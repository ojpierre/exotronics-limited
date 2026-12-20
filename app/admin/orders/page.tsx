import Link from "next/link"
import { and, desc, eq, ilike, inArray, or, sql } from "drizzle-orm"
import { requireAdmin } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { orders, orderItems, orderStatusEnum, users } from "@/lib/db/schema"
import { advanceOrder, cancelOrder } from "../actions"
import { ActionForm } from "../controls"
import { transitions } from "../rules"
import { asDate, Badge, field, limit, List, money, panel, query, Title, type PageProps } from "../shared"

function Fulfilment({ order: o }: { order: typeof orders.$inferSelect }) {
  if (o.totalKes === null) return <p>Historical USD order · read-only</p>
  if (o.paymentStatus === "REVIEW") return <p>Review payment and stock before taking further action. No automatic refund has been made.</p>
  const next = o.status in transitions ? transitions[o.status as keyof typeof transitions] : undefined
  return <>
    {o.paymentStatus === "PAID" && next && <ActionForm key={o.status} action={advanceOrder}
      label={next === "PROCESSING" ? "Start packing" : next === "SHIPPED" ? "Mark shipped" : "Mark delivered"}>
      <input type="hidden" name="id" value={o.id} /><input type="hidden" name="previous" value={o.status} />
      {next === "SHIPPED" && <label className="block">Tracking number<input name="tracking" className={field} required maxLength={255} /></label>}
    </ActionForm>}
    {["PENDING","PROCESSING"].includes(o.status) && <details>
      <summary className="cursor-pointer text-red-800">Cancel order</summary>
      <ActionForm action={cancelOrder} label="Confirm cancellation">
        <input type="hidden" name="id" value={o.id} /><input type="hidden" name="payment" value={o.paymentStatus} />
        {o.paymentStatus === "PAID" && <p className="mt-3">This flags the payment for manual refund and stock review. It does not return funds.</p>}
        <label className="mt-3 block">Cancellation reason<input className={field} required minLength={3} maxLength={300} name="reason" /></label>
      </ActionForm>
    </details>}
  </>
}

export default async function OrdersPage({ searchParams }: PageProps) {
  await requireAdmin()
  const f = query(await searchParams)
  const status = orderStatusEnum.enumValues.find(s => s === f.status)
  const date = /^\d{4}-\d{2}-\d{2}$/.test(f.date) && Number.isFinite(Date.parse(f.date)) ? f.date : null
  const rows = await db.select({ order: orders, account: users.name, accountEmail: users.email }).from(orders)
    .leftJoin(users,eq(orders.userId,users.id)).where(and(
      f.q ? or(ilike(orders.id,f.pattern),ilike(orders.email,f.pattern),ilike(orders.customerName,f.pattern),ilike(users.name,f.pattern),ilike(users.email,f.pattern)) : undefined,
      f.customer ? eq(orders.userId,f.customer) : undefined,
      date ? sql`(${orders.createdAt} AT TIME ZONE 'UTC' AT TIME ZONE 'Africa/Nairobi')::date = ${date}::date` : undefined,
      status ? eq(orders.status,status) : f.status === "TO_PACK" ? and(eq(orders.paymentStatus,"PAID"),eq(orders.status,"PENDING")) :
        ["PAID","UNPAID","REVIEW"].includes(f.status) ? eq(orders.paymentStatus,f.status) : undefined
    )).orderBy(desc(orders.createdAt),orders.id).limit(limit+1).offset(f.offset)
  const lines = rows.length ? await db.select().from(orderItems).where(inArray(orderItems.orderId, rows.map(r => r.order.id))) : []
  return <>
    <Title caption="Open an order for delivery details, items and next steps.">Orders</Title>
    {f.customer && <Link className="underline" href="/admin/orders">Viewing one customer · Show all orders</Link>}
    <List filters={f} count={rows.length} placeholder="Order ID, name or email" statuses={["TO_PACK", ...orderStatusEnum.enumValues,"PAID","UNPAID","REVIEW"]} dates>
      {rows.slice(0,limit).map(({order:o, account, accountEmail}) => <details className={panel} key={o.id}>
        <summary className="cursor-pointer">
          <span className="inline-flex w-[94%] flex-wrap items-center gap-3 align-middle">
            <span className="min-w-40 flex-1"><strong>{o.customerName || account || "Guest"}</strong><span className="block text-xs text-muted-foreground">{o.id} · {asDate(o.createdAt)}</span></span>
            <strong>{money(o.totalKes,o.totalUsd)}</strong><Badge value={o.totalKes === null ? "LEGACY" : o.paymentStatus} /><Badge value={o.status} />
          </span>
        </summary>
        <div className="mt-4 space-y-4 border-t pt-4">
          <p>{o.email || accountEmail} · {o.phone}<br />{o.shippingAddress}{o.tracking && <><br />Tracking: {o.tracking}</>}</p>
          <ul className="space-y-2 rounded-xl bg-surface-soft p-4">
            {lines.filter(l => l.orderId === o.id).map(l => <li key={l.id}>{l.quantity} × {l.productName} · {l.sku} {l.options} · {money(l.priceKes,l.priceUsd)} each
              {!!l.installationKes && " + installation " + money(l.installationKes) + " each"}</li>)}
            {o.shippingKes != null && <li>Delivery: {money(o.shippingKes)}</li>}
          </ul>
          <Link className="inline-block underline" href={"/admin/payments?q=" + encodeURIComponent(o.id)}>Check payments</Link>
          <Fulfilment order={o} />
        </div>
      </details>)}
    </List>
  </>
}