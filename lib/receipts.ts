import { sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { orderDetails, orderLink, sendEmail } from "@/lib/email"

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
    const id = String(row.order_id)
    const order = await orderDetails(id).catch(() => null)
    if (!order) continue
    const receipt = row.receipt ? "M-Pesa receipt: " + row.receipt : "PayHero reference: " + row.reference
    // Alert the shop first and independently, so a bad customer address never hides a paid order.
    // Retries reuse the idempotency key, so the owner gets one alert per order.
    const owner = process.env.SHOP_NOTIFY_EMAIL
    if (owner && !await sendEmail(owner, "New paid order · " + id + " · " + order.total, [
      "A new order has been paid and is ready to pack.", "",
      "Order " + id, ...order.summary, receipt, "",
      "Customer: " + order.name + " · " + order.phone + " · " + order.email,
      "Deliver to: " + order.address, "",
      "Open in admin: " + new URL("/admin/orders?q=" + encodeURIComponent(id), process.env.AUTH_URL || "https://exotronics.co.ke").href,
    ].join("\n"), "exotronics-owner/" + id)) console.error("Owner order alert not sent")
    const delivered = await sendEmail(order.email, "Exotronics order confirmed · " + id, [
      `Hi ${order.name || "there"},`, "",
      "Thank you for shopping with Exotronics. Your M-Pesa payment is confirmed and we have received your order.", "",
      "Order " + id, ...order.summary, receipt, "", "Deliver to: " + order.address, "",
      "We will email you when it is dispatched.",
      order.signedIn ? "Follow your order: " + orderLink(id, true)
        : "Track it from the browser you ordered on (" + orderLink(id, false) + "), or reply to this email.",
    ].join("\n"), "exotronics-receipt/" + id)
    if (!delivered) continue
    await db.execute(sql`UPDATE receipt_queue SET sent_at = now() WHERE order_id = ${id} AND sent_at IS NULL`)
    sent++
  }
  return { configured: true, sent, failed: rows.length - sent }
}
