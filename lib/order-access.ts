import { createHash } from "node:crypto"
import { cookies } from "next/headers"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"
import { db } from "./db"
import { orders } from "./db/schema"

export const digest = (value: string) => createHash("sha256").update(value).digest("hex")
export async function authorizedOrder(id: string) {
  const [order] = await db.select().from(orders).where(eq(orders.id, id)).limit(1)
  if (!order) return null
  if (order.userId) return (await auth())?.user?.id === order.userId ? order : null
  if (!order.expiresAt || Date.now() > order.expiresAt.getTime() + 86400000) return null
  const token = (await cookies()).get("guest-" + id)?.value
  return token && digest(token) === order.guestHash ? order : null
}
