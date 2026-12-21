import { createHash } from "node:crypto"
import { eq } from "drizzle-orm"
import { after } from "next/server"
import { db } from "@/lib/db"
import { reconcilePayment } from "@/lib/payhero"
import { callbackSchema } from "@/lib/payhero-client"
import { paymentEvents, payments } from "@/lib/payhero-schema"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const parsed = callbackSchema.safeParse(body)
  // Log shape only: never phone numbers, references or amounts. Lets us diagnose provider changes.
  if (!parsed.success) {
    console.warn("payhero_callback rejected", JSON.stringify({
      keys: body && typeof body === "object" ? Object.keys(body) : typeof body,
      responseKeys: body?.response && typeof body.response === "object" ? Object.keys(body.response) : null,
      issues: parsed.error.issues.slice(0, 5).map(i => i.path.join(".") + ":" + i.code),
    }))
    return new Response(null, { status: 400 })
  }
  const event = parsed.data
  const { status } = event
  const [attempt] = await db.select().from(payments)
    .where(eq(payments.externalReference, event.external)).limit(1)
  if (!attempt) {
    console.warn("payhero_callback unmatched", JSON.stringify({ status: parsed.data.status }))
    return new Response(null, { status: 204 })
  }
  // Tie the event to this attempt: by PayHero reference (documented body) or by the
  // CheckoutRequestID PayHero returned when we sent the prompt (STK body).
  const linked = event.providerReference ? event.providerReference === attempt.reference
    : !!event.checkoutRequestId && event.checkoutRequestId === attempt.checkoutRequestId
  // The callback can beat our own save of the prompt's ids (or follow a timed-out push).
  // Without ids to compare it is unlinked, not a mismatch: verification with PayHero decides.
  const comparable = !!(attempt.reference || attempt.checkoutRequestId)
  const mismatch = (event.amount !== null && event.amount !== attempt.amountKes) ||
    (event.channel !== null && event.channel !== attempt.channelId) || (status && comparable && !linked)
  const kind = mismatch ? "MISMATCH" : !status ? "FAILED" : linked ? "SUCCESS" : "UNLINKED"
  const id = createHash("sha256").update(JSON.stringify(parsed.data)).digest("hex")
  const inserted = await db.insert(paymentEvents).values({
    id, paymentId: attempt.id, kind,
    // Store the attempt's own PayHero reference once linked, so verification compares like with like.
    reference: event.providerReference ?? (linked ? attempt.reference : null),
    receipt: event.receipt,
  }).onConflictDoNothing().returning({ id: paymentEvents.id })
  console.info("payhero_callback", JSON.stringify({ status, kind, duplicate: !inserted.length }))
  if (inserted.length && !mismatch) after(() => reconcilePayment(attempt.id, true))
  return new Response(null, { status: 204 })
}
