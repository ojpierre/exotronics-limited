import { createHash } from "node:crypto"
import { eq } from "drizzle-orm"
import { after } from "next/server"
import { db } from "@/lib/db"
import { reconcilePayment } from "@/lib/payhero"
import { callbackSchema } from "@/lib/payhero-client"
import { paymentEvents, payments } from "@/lib/payhero-schema"

export async function POST(request: Request) {
  const parsed = callbackSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return new Response(null, { status: 400 })
  const { status, response } = parsed.data
  const [attempt] = await db.select().from(payments)
    .where(eq(payments.externalReference, response.User_Reference)).limit(1)
  if (!attempt) return new Response(null, { status: 204 })
  const mismatch = response.Amount !== attempt.amountKes || response.channel_id !== attempt.channelId ||
    (status && attempt.reference && response.Transaction_Reference !== attempt.reference)
  const kind = mismatch ? "MISMATCH" : status ? "SUCCESS" : "FAILED"
  const id = createHash("sha256").update(JSON.stringify(parsed.data)).digest("hex")
  const inserted = await db.insert(paymentEvents).values({
    id, paymentId: attempt.id, kind, reference: response.Transaction_Reference || null,
    receipt: response.MPESA_Reference || null,
  }).onConflictDoNothing().returning({ id: paymentEvents.id })
  if (inserted.length && !mismatch) after(() => reconcilePayment(attempt.id, true))
  return new Response(null, { status: 204 })
}
