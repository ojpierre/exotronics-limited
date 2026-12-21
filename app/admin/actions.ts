"use server"

import { revalidatePath } from "next/cache"
import { after } from "next/server"
import { sql, type SQL } from "drizzle-orm"
import { z } from "zod"
import { requireAdmin } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { reconcilePayment } from "@/lib/payhero"
import { sendStatusUpdate } from "@/lib/email"
import { categories, quoteStates, transitions } from "./rules"

const id = z.string().trim().min(1).max(255)
const amount = z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().max(2_147_483_647))
const reason = z.string().trim().min(3).max(300)
const productSchema = z.object({
  id: id.optional(),
  version: z.string().datetime().optional(),
  sku: z.string().trim().min(1).max(100),
  name: id,
  image: z.string().trim().max(512).regex(/^\/(?!\/)(?!.*\.\.)[\w /.-]+\.(?:png|jpe?g|avif|webp)$/i),
  category: z.enum(categories),
  description: z.string().trim().min(1).max(2000),
  // Whole dollars or cents, e.g. 0.01 for a KES 1 test item.
  price: z.union([z.literal("").transform(() => null),
    z.string().trim().regex(/^\d{1,6}(\.\d{1,2})?$/).transform(Number).pipe(z.number().positive())]),
  installation: amount,
  stock: amount,
  active: z.literal("on").optional(),
  reason,
})

async function audited(actor: string, action: string, details: string, mutation: SQL) {
  try {
    const result = await db.execute(sql`
      WITH changed AS (${mutation})
      INSERT INTO audit_log (id, actor_id, action, details)
      SELECT ${crypto.randomUUID()}, ${actor}, ${action}, ${details} FROM changed
      RETURNING id`)
    if (!result.rows.length) return { error: "Nothing changed. Refresh and check the current status or reserved stock." }
  } catch {
    return { error: "Could not save. Check for a duplicate SKU, pending payment or database issue." }
  }
  revalidatePath("/admin", "layout")
  return { message: "Saved." }
}

export async function saveProduct(form: FormData) {
  const actor = await requireAdmin()
  const parsed = productSchema.safeParse(Object.fromEntries(form))
  if (!parsed.success) return { error: "Check the product fields, local image path, prices (up to 2 decimals), whole-number stock and reason." }
  const p = parsed.data
  if (p.active && !p.price) return { error: "Enter a positive USD price before publishing." }
  if (p.active && !await currentRate()) return { error: "Set the USD to KES rate before publishing." }
  if (p.id && !p.version) return { error: "Refresh the product first." }
  const productId = p.id || crypto.randomUUID()
  const mutation = p.id ? sql`
    UPDATE products SET name=${p.name}, sku=${p.sku}, image=${p.image}, category=${p.category},
      description=${p.description}, price_usd=${p.price}, installation_usd=${p.installation},
      price_kes=NULL, installation_kes=0,
      stock=${p.stock}, active=${!!p.active}, updated_at=now()
    WHERE id=${p.id} AND updated_at=${p.version} AND reserved <= ${p.stock}
      AND (reserved=0 OR sku=${p.sku})
    RETURNING id` : sql`
    INSERT INTO products (id,sku,name,image,category,description,price_usd,installation_usd,stock,active)
    VALUES (${productId},${p.sku},${p.name},${p.image},${p.category},${p.description},${p.price},${p.installation},${p.stock},${!!p.active})
    RETURNING id`
  const result = await audited(actor.id, p.id ? "Product updated" : "Product created",
    `${productId} · ${p.sku} · ${p.stock} on hand · ${p.price ? "USD " + p.price : "No price"} · ${p.active ? "Published" : "Archived"} · ${p.reason}`, mutation)
  if (!result.error) revalidatePath("/", "layout")
  return result
}

async function currentRate() {
  const result = await db.execute(sql`SELECT usd_kes_rate AS rate FROM shop_settings WHERE id`)
  return result.rows[0]?.rate ? Number(result.rows[0].rate) : null
}

// The shop_settings trigger reprices every USD-priced product in the same statement (see shop.sql).
// Orders already placed keep the shilling amounts they were reserved at.
export async function saveRate(form: FormData) {
  const actor = await requireAdmin()
  const input = z.object({
    rate: z.string().trim().regex(/^\d{1,6}(\.\d{1,4})?$/).transform(Number).pipe(z.number().positive()),
    reason,
  }).safeParse(Object.fromEntries(form))
  if (!input.success) return { error: "Enter a positive rate (up to 4 decimals) and a reason." }
  const previous = await currentRate()
  const result = await audited(actor.id, "Exchange rate updated",
    `1 USD = KES ${previous ?? "unset"} → ${input.data.rate} · ${input.data.reason}`,
    sql`UPDATE shop_settings SET usd_kes_rate=${input.data.rate}, updated_at=now() WHERE id RETURNING id`)
  if (!result.error) revalidatePath("/", "layout")
  return result
}

export async function updateQuote(form: FormData) {
  const actor = await requireAdmin()
  const input = z.object({ id, status: z.enum(quoteStates), previous: z.enum(quoteStates) }).safeParse(Object.fromEntries(form))
  if (!input.success) return { error: "Invalid quote." }
  const q = input.data
  return audited(actor.id, "Quote updated", q.id + " → " + q.status,
    sql`UPDATE quotes SET status=${q.status} WHERE id=${q.id} AND status=${q.previous} RETURNING id`)
}

export async function advanceOrder(form: FormData) {
  const actor = await requireAdmin()
  const input = z.object({ id, previous: z.enum(["PENDING", "PROCESSING", "SHIPPED"]), tracking: id.optional() }).safeParse(Object.fromEntries(form))
  if (!input.success) return { error: "Check the order and tracking number." }
  const o = input.data
  const next = transitions[o.previous]
  if (next === "SHIPPED" && !o.tracking) return { error: "Provide a tracking number." }
  const result = await audited(actor.id, "Order updated", o.id + " → " + next,
    sql`UPDATE orders SET status=${next}, updated_at=now()
      ${next === "SHIPPED" ? sql`, tracking=${o.tracking}` : sql``}
      WHERE id=${o.id} AND status=${o.previous} AND payment_status='PAID' RETURNING id`)
  // Notify the customer after the response; the status change never waits on email.
  if (!result.error) after(() => sendStatusUpdate(o.id).catch(() => console.error("Status email deferred")))
  return result
}

export async function cancelOrder(form: FormData) {
  const actor = await requireAdmin()
  const input = z.object({ id, reason, payment: z.enum(["PAID", "UNPAID"]) }).safeParse(Object.fromEntries(form))
  if (!input.success) return { error: "Supply a cancellation reason." }
  const o = input.data
  const paid = o.payment === "PAID"
  return audited(actor.id, paid ? "Order cancelled · refund review" : "Order cancelled", o.id + " · " + o.reason,
    paid ? sql`UPDATE orders SET status='CANCELLED', payment_status='REVIEW', updated_at=now()
      WHERE id=${o.id} AND payment_status='PAID' AND status IN ('PENDING','PROCESSING') RETURNING id`
    : sql`SELECT release_order(id) FROM orders WHERE id=${o.id} AND status='PENDING' AND payment_status='UNPAID' AND total_kes IS NOT NULL`)
}

export async function checkPayment(form: FormData) {
  const actor = await requireAdmin()
  const input = z.object({ id, reference: id.optional() }).safeParse(Object.fromEntries(form))
  if (!input.success) return { error: "Check the payment reference." }
  try {
    await reconcilePayment(input.data.id, true, input.data.reference)
    await db.execute(sql`INSERT INTO audit_log (id, actor_id, action, details)
      VALUES (${crypto.randomUUID()}, ${actor.id}, 'Payment recheck', ${input.data.id})`)
  } catch {
    return { error: "Check unavailable. Refresh and verify the reference and PayHero configuration." }
  }
  revalidatePath("/admin", "layout")
  return { message: "Recheck requested. Review the latest status." }
}
