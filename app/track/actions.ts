"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { sql } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/lib/db"
import { allowAuthRequest } from "@/lib/auth-limits"
import { emailSchema } from "@/lib/auth-validation"
import { trackingCode } from "@/lib/order-tracking"

const lookup = z.object({
  order: z.string().trim().toUpperCase().regex(/^EX-[0-9A-F]{16}$/),
  email: emailSchema,
})

/** Order number + checkout email -> signed tracking link. Same answer for every miss. */
export async function findOrder(form: FormData) {
  const input = lookup.safeParse({ order: form.get("order"), email: form.get("email") })
  if (!input.success) redirect("/track?error=format")
  const { order, email } = input.data
  // Throttle by order and by IP so order numbers cannot be paired with guessed emails at scale.
  if (!(await allowAuthRequest("track", order, await headers(), 8))) redirect("/track?error=wait")
  const { rows } = await db.execute(sql`
    SELECT id FROM orders WHERE id = ${order} AND lower(trim(email)) = ${email} AND total_kes IS NOT NULL`)
  if (!rows.length) redirect("/track?error=notfound")
  redirect("/track?order=" + encodeURIComponent(order) + "&code=" + trackingCode(order))
}
