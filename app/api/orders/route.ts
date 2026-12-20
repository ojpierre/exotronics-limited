import { NextResponse } from "next/server"
import { eq, sql } from "drizzle-orm"
import { auth } from "@/auth"
import { allowAuthRequest } from "@/lib/auth-limits"
import { db } from "@/lib/db"
import { orders } from "@/lib/db/schema"
import { readCatalog } from "@/lib/shop-catalog"
import { checkoutSchema, MPESA_MAX_KES, OverLimitError, priceOrder } from "@/lib/checkout"
import { digest } from "@/lib/order-access"

const error = (message: string, status: number) => NextResponse.json({ error: message }, { status })

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json") ||
      (req.headers.has("origin") && req.headers.get("origin") !== new URL(req.url).origin)) {
    return error("Invalid checkout request.", 403)
  }
  const input = checkoutSchema.safeParse(await req.json().catch(() => null))
  if (!input.success) return error("Check your address, Kenyan mobile number and cart.", 400)
  const { key, name, email, phone, address } = input.data
  const catalog = await readCatalog()
  if (!catalog.enabled || catalog.shipping === null) return error("Online payments are not available yet.", 503)
  const userId = (await auth())?.user?.id ?? null
  const checkoutKey = digest(JSON.stringify([userId, key]))
  const guestHash = userId ? null : digest(key)
  function confirmation(id: string) {
    const response = NextResponse.json({ id })
    if (!userId) response.cookies.set("guest-" + id, key, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 86400, path: "/",
    })
    return response
  }
  async function existing() {
    const [row] = await db.select({ id: orders.id }).from(orders).where(eq(orders.checkoutKey, checkoutKey))
    return row?.id
  }
  try {
    const previous = await existing()
    if (previous) return confirmation(previous)
    if (!await allowAuthRequest("checkout", email, req.headers, 6)) return error("Please wait before placing another order.", 429)
    const id = "EX-" + crypto.randomUUID().replaceAll("-", "").slice(0,16).toUpperCase()
    let priced
    try { priced = priceOrder(input.data, catalog) }
    catch (err) {
      if (err instanceof OverLimitError) return error(`M-Pesa accepts up to KES ${MPESA_MAX_KES.toLocaleString("en-KE")} per payment. Reduce your bag or request a quote.`, 422)
      return error("An item, option or price changed. Refresh and update your bag.", 409)
    }
    await db.batch([
      db.insert(orders).values({
        id, userId, guestHash, checkoutKey, customerName: name, email, phone, shippingAddress: address,
        totalKes: priced.total, shippingKes: catalog.shipping, expiresAt: sql`now() + interval '20 minutes'`,
      }),
      db.execute(sql`SELECT reserve_lines(${id},${JSON.stringify(priced.lines)}::jsonb)`),
    ])
    return confirmation(id)
  } catch (err) {
    const previous = await existing().catch(() => null)
    if (previous) return confirmation(previous)
    return String(err).includes("cart_changed")
      ? error("Stock or prices changed. Update your bag before trying again.",409)
      : error("Order could not be saved. Retry with this same bag.",503)
  }
}
