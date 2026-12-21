import { sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { emailSchema } from "@/lib/auth-validation"

const kes = (value: number) => "KES " + value.toLocaleString("en-KE")

/** Sends one plain-text email through Resend. Never logs recipients or bodies. */
export async function sendEmail(to: string, subject: string, text: string, idempotencyKey: string) {
  const { RESEND_API_KEY, AUTH_EMAIL_FROM } = process.env
  const recipient = emailSchema.safeParse(to)
  if (!RESEND_API_KEY || !AUTH_EMAIL_FROM || !recipient.success) return false
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
        // Resend drops repeats of the same key for 24 hours, so retries never double-send.
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({
        from: AUTH_EMAIL_FROM, to: [recipient.data], subject, text,
        reply_to: process.env.SHOP_NOTIFY_EMAIL || undefined,
      }),
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) console.error("Email not accepted:", response.status, subject.split(" · ")[0])
    return response.ok && !!(await response.json()).id
  } catch {
    console.error("Email provider unavailable:", subject.split(" · ")[0])
    return false
  }
}

/** Where the customer can follow the order: their account, or this browser's guest link. */
export function orderLink(id: string, signedIn: boolean) {
  const base = process.env.AUTH_URL || "https://exotronics.co.ke"
  return new URL(signedIn ? "/account/orders" : "/checkout?order=" + encodeURIComponent(id), base).href
}

/** Snapshot of an order for emails: what was bought, where it goes, what was paid. */
export async function orderDetails(id: string) {
  const { rows: [order] } = await db.execute(sql`
    SELECT id, customer_name, email, phone, shipping_address, total_kes, shipping_kes, status, tracking,
      user_id IS NOT NULL AS signed_in
    FROM orders WHERE id = ${id}`)
  if (!order) return null
  const { rows: lines } = await db.execute(sql`
    SELECT product_name, options, quantity, price_kes, installation_kes FROM order_items
    WHERE order_id = ${id} ORDER BY product_name`)
  const items = lines.map(l => {
    const qty = Number(l.quantity)
    const each = Number(l.price_kes) + Number(l.installation_kes)
    return `- ${qty} x ${l.product_name}${l.options ? " (" + l.options + ")" : ""}` +
      `${Number(l.installation_kes) ? " + installation" : ""}: ${kes(each * qty)}`
  })
  const delivery = Number(order.shipping_kes) ? kes(Number(order.shipping_kes)) : "Free"
  return {
    id: String(order.id), name: String(order.customer_name ?? ""), email: String(order.email ?? ""),
    phone: String(order.phone ?? ""), address: String(order.shipping_address), status: String(order.status),
    tracking: order.tracking ? String(order.tracking) : null, total: kes(Number(order.total_kes)),
    signedIn: Boolean(order.signed_in), summary: [...items, "Delivery: " + delivery, "Total paid: " + kes(Number(order.total_kes))],
  }
}

const updates: Record<string, (tracking: string | null) => string> = {
  PROCESSING: () => "We are preparing your order for dispatch.",
  SHIPPED: tracking => "Your order is on its way." + (tracking ? " Tracking: " + tracking + "." : ""),
  DELIVERED: () => "Your order has been delivered. Thank you for shopping with Exotronics.",
}

/** Tells the customer their order moved on. Safe to call more than once per status. */
export async function sendStatusUpdate(id: string) {
  const order = await orderDetails(id)
  const message = order && updates[order.status]
  if (!order || !message || !order.email) return false
  return sendEmail(order.email, `Exotronics order ${order.status.toLowerCase()} · ${order.id}`, [
    `Hi ${order.name || "there"},`, "", message(order.tracking), "",
    "Order " + order.id, ...order.summary, "", "Deliver to: " + order.address, "",
    order.signedIn ? "View your order: " + orderLink(order.id, true)
      : "Reply to this email if you have any questions about your order.",
  ].join("\n"), `exotronics-status/${order.id}/${order.status}`)
}
