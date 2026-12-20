import { sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { emailSchema } from "@/lib/auth-validation"

// Claim a bounded batch in one statement. A crashed worker leaves its rows available
// after the lease, and a repeated send uses the same provider idempotency key.
export async function sendReceipts(orderId?: string) {
  const { RESEND_API_KEY, AUTH_EMAIL_FROM } = process.env
  if (!RESEND_API_KEY || !AUTH_EMAIL_FROM) return { configured: false, sent: 0, failed: 0 }

  const { rows } = await db.execute(sql`
    WITH due AS (
      SELECT q.order_id, o.email, o.total_kes, p.reference, p.receipt
      FROM receipt_queue q
      JOIN orders o ON o.id = q.order_id
      JOIN payments p ON p.order_id = o.id AND p.status = 'SUCCESS' AND p.amount_kes = o.total_kes
      WHERE q.sent_at IS NULL AND q.next_attempt <= now() AND q.attempts < 8
        AND (${orderId ?? null}::text IS NULL OR q.order_id = ${orderId ?? null})
        AND o.payment_status = 'PAID' AND o.email IS NOT NULL
      ORDER BY q.next_attempt, q.order_id LIMIT 5 FOR UPDATE OF q SKIP LOCKED
    )
    UPDATE receipt_queue q SET attempts = q.attempts + 1,
      next_attempt = now() + interval '2 minutes' * power(2, q.attempts)
    FROM due WHERE q.order_id = due.order_id
    RETURNING q.order_id, due.email, due.total_kes, due.reference, due.receipt
  `)
  let sent = 0
  for (const row of rows) {
    try {
      const to = emailSchema.parse(row.email)
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + RESEND_API_KEY,
          "Content-Type": "application/json",
          "Idempotency-Key": "exotronics-receipt/" + row.order_id,
        },
        body: JSON.stringify({
          from: AUTH_EMAIL_FROM, to: [to], subject: "Exotronics payment receipt · " + row.order_id,
          text: [
            "Thank you for shopping with Exotronics. Your M-Pesa payment is confirmed.",
            "Order: " + row.order_id,
            "Amount received: KES " + Number(row.total_kes).toLocaleString("en-KE"),
            row.receipt ? "M-Pesa receipt: " + row.receipt : "PayHero reference: " + row.reference,
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(5000),
      })
      if (!result.ok || !(await result.json()).id) continue
      await db.execute(sql`UPDATE receipt_queue SET sent_at = now() WHERE order_id = ${row.order_id} AND sent_at IS NULL`)
      sent++
    } catch {
      // Leave the row unsent. Do not log the recipient or payment response.
    }
  }
  return { configured: true, sent, failed: rows.length - sent }
}
