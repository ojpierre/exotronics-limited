import { createHmac, timingSafeEqual } from "node:crypto"
import { sql } from "drizzle-orm"
import { db } from "@/lib/db"

// A tracking code proves the holder received this order's email (or looked it up with the
// order's email address). The order number alone is printed on receipts, so it is not enough.
function secret() {
  const value = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET
  if (!value) throw new Error("Order tracking unavailable")
  return value
}

export function trackingCode(orderId: string) {
  return createHmac("sha256", secret()).update("track:" + orderId).digest("base64url").slice(0, 22)
}

export function validTrackingCode(orderId: string, code: string) {
  const expected = Buffer.from(trackingCode(orderId))
  const given = Buffer.from(code)
  return given.length === expected.length && timingSafeEqual(given, expected)
}

export function trackingUrl(orderId: string) {
  const url = new URL("/track", process.env.AUTH_URL || "https://exotronics.co.ke")
  url.searchParams.set("order", orderId)
  url.searchParams.set("code", trackingCode(orderId))
  return url.href
}

/** Public view of an order: status and contents only, never address, phone or email. */
export async function trackedOrder(orderId: string) {
  const { rows: [order] } = await db.execute(sql`
    SELECT o.id, o.created_at, o.status, o.payment_status, o.total_kes, o.shipping_kes, o.tracking, o.expires_at,
      (SELECT p.receipt FROM payments p WHERE p.order_id = o.id AND p.status = 'SUCCESS' ORDER BY p.created_at DESC LIMIT 1) AS receipt
    FROM orders o WHERE o.id = ${orderId} AND o.total_kes IS NOT NULL`)
  if (!order) return null
  const { rows: items } = await db.execute(sql`
    SELECT product_name, options, quantity, installation_kes FROM order_items WHERE order_id = ${orderId} ORDER BY product_name`)
  return {
    id: String(order.id), createdAt: new Date(String(order.created_at)), status: String(order.status),
    payment: String(order.payment_status), totalKes: Number(order.total_kes), shippingKes: Number(order.shipping_kes ?? 0),
    tracking: order.tracking ? String(order.tracking) : null, receipt: order.receipt ? String(order.receipt) : null,
    expired: !!order.expires_at && new Date(String(order.expires_at)).getTime() < Date.now(),
    items: items.map(i => ({
      name: String(i.product_name), options: i.options ? String(i.options) : "",
      quantity: Number(i.quantity), installation: Number(i.installation_kes) > 0,
    })),
  }
}
