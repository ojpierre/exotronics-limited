import { sendReceipts } from "@/lib/receipts"
import { and, asc, eq, lte, sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { reconcilePayment } from "@/lib/payhero"
import { payments } from "@/lib/payhero-schema"

// Up to 10 PayHero checks and 5 receipt batches with 5s timeouts each.
export const maxDuration = 60

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get("authorization") !== "Bearer " + secret) {
    return new Response(null, { status: 401 })
  }
  await db.execute(sql`select expire_orders()`)
  const due = await db.select({ id: payments.id }).from(payments)
    .where(and(eq(payments.status, "PENDING"), lte(payments.nextCheck, sql`now()`)))
    .orderBy(asc(payments.nextCheck)).limit(10)
  const results = await Promise.allSettled(due.map(row => reconcilePayment(row.id)))
  const errors = results.filter(result => result.status === "rejected").length
  return Response.json({ checked: due.length, errors, receipts: await sendReceipts() }, { status: errors ? 503 : 200 })
}
