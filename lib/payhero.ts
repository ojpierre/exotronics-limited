import { createHmac, randomUUID } from "node:crypto"
import { and, desc, eq, inArray, lte, sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { payments, paymentEvents } from "./payhero-schema"
import { preflight, push, verifyPayment } from "./payhero-client"
import { sendReceipts } from "./receipts"

export async function lastPayment(orderId: string) {
  const [row] = await db.select().from(payments).where(eq(payments.orderId, orderId))
    .orderBy(desc(payments.createdAt)).limit(1)
  return row
}

export async function initiatePayment(orderId: string, phone: string, ip: string) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET
  if (!secret) throw new Error("Payment rate limits unavailable")
  const digest = (key: string) => createHmac("sha256", secret).update(key).digest("hex")
  const callback = await preflight()
  const id = randomUUID()
  const external = "EX-" + randomUUID().replaceAll("-", "")
  const mask = "••••••" + phone.slice(-4)
  const result = await db.execute(sql`select begin_payment(${orderId}, ${id}, ${external},
    ${mask}, ${digest(phone)}, ${digest(ip)}) as charge`)
  const amount = Number(result.rows[0].charge)
  if (amount === -1) return "LIMITED"
  if (!Number.isSafeInteger(amount) || amount <= 0) return "BLOCKED"

  // A timeout may mean that PayHero accepted the prompt. Keep the reservation
  // on this attempt and wait for a callback or operator reconciliation.
  try {
    const response = await push(amount, phone, external, callback)
    await db.update(payments).set({
      reference: response.reference, checkoutRequestId: response.CheckoutRequestID, updatedAt: new Date(),
    }).where(and(eq(payments.id, id), eq(payments.status, "PENDING")))
  } catch {
    await db.update(payments).set({ issue: "Prompt unconfirmed. Check PayHero before retrying." })
      .where(and(eq(payments.id, id), eq(payments.status, "PENDING")))
  }
  return "PENDING"
}

// Called by the cron worker, the verified owner's status poll, an admin action
// or a newly recorded callback. Never accept a callback as proof of payment.
export async function reconcilePayment(id: string, force = false, candidate?: string) {
  const [attempt] = await db.update(payments).set({
    checks: sql`checks + 1`,
    nextCheck: sql`now() + least(900, 6 * power(2, least(checks, 8))) * interval '1 second'`,
  }).where(and(
    eq(payments.id, id),
    force ? inArray(payments.status, ["PENDING", "FAILED", "REVIEW"]) : eq(payments.status, "PENDING"),
    force ? undefined : lte(payments.nextCheck, sql`now()`),
  )).returning()
  if (!attempt) return
  const events = await db.select().from(paymentEvents).where(and(
    eq(paymentEvents.paymentId, id), inArray(paymentEvents.kind, ["SUCCESS", "MISMATCH"]),
  )).orderBy(desc(paymentEvents.createdAt)).limit(10)
  const event = events.find(row => row.kind === "SUCCESS")
  const ref = attempt.reference || candidate?.trim() || event?.reference
  const mutable = and(eq(payments.id, id), eq(payments.status, attempt.status))
  // Do not let permanently unresolved attempts crowd out the current queue.
  // A subsequent callback or a manual recheck can still settle an old attempt.
  if (!force && attempt.createdAt.getTime() < Date.now() - 86400000) {
    await db.update(payments).set({
      status: "REVIEW", issue: "Unconfirmed for 24 hours. Reconcile against PayHero.", updatedAt: new Date(),
    }).where(mutable)
    return
  }
  if (!ref || ref.length > 160) {
    if (attempt.checks > 4) await db.update(payments).set({
      issue: "Missing PayHero reference. Match the external reference in the dashboard.",
    }).where(mutable)
    return
  }

  const verified = await verifyPayment(attempt, ref).catch(() => null)
  if (!verified || verified.status === "PENDING") {
    if (attempt.checks > 5) await db.update(payments).set({
      issue: "Still awaiting confirmation from PayHero.",
    }).where(mutable)
    return
  }
  const conflict = events.some(row => row.kind === "MISMATCH" ||
    row.reference !== ref || (verified.status === "SUCCESS" && verified.receipt && row.receipt !== verified.receipt))
  if (verified.status === "REVIEW" || (verified.status === "SUCCESS" && conflict)) {
    await db.update(payments).set({
      status: "REVIEW", issue: "Transaction details disagree. Check the PayHero ledger.", updatedAt: new Date(),
    }).where(mutable)
    return
  }
  if (verified.status === "FAILED") {
    await db.update(payments).set({ status: "FAILED", reference: ref, issue: null, updatedAt: new Date() })
      .where(mutable)
    return
  }
  if (!attempt.reference) {
    await db.update(payments).set({ reference: ref }).where(mutable)
  }
  const settled = await db.execute(sql`select settle_payment(${id}, ${verified.receipt}) as state`)
  if (settled.rows[0]?.state === "PAID") {
    // The daily worker retries failed sends; the payment is already committed.
    await sendReceipts(attempt.orderId).catch(() => console.error("Receipt delivery deferred"))
  }
}
