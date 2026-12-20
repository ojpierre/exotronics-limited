import { and, desc, eq, ilike, inArray, or } from "drizzle-orm"
import { requireAdmin } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { payments } from "@/lib/db/schema"
import { checkPayment } from "../actions"
import { ActionForm } from "../controls"
import { asDate, Badge, field, limit, List, money, panel, query, Title, type PageProps } from "../shared"

export default async function PaymentsPage({ searchParams }: PageProps) {
  await requireAdmin()
  const f = query(await searchParams)
  const rows = await db.select().from(payments).where(and(
    f.q ? or(ilike(payments.orderId,f.pattern), ilike(payments.externalReference,f.pattern), ilike(payments.receipt,f.pattern), ilike(payments.reference,f.pattern)) : undefined,
    f.status === "UNRESOLVED" ? inArray(payments.status,["PENDING","REVIEW"]) : f.status ? eq(payments.status,f.status) : undefined
  )).orderBy(desc(payments.createdAt),payments.id).limit(limit+1).offset(f.offset)
  return <>
    <Title caption="Recheck an existing attempt with PayHero without sending another prompt.">Payments</Title>
    <List filters={f} count={rows.length} placeholder="Order, reference or receipt" statuses={["UNRESOLVED","PENDING","SUCCESS","FAILED","REVIEW"]}>
      {rows.slice(0,limit).map(p => <article className={panel + " space-y-3"} key={p.id}>
        <div className="flex flex-wrap items-center gap-3"><h2 className="font-bold">{money(p.amountKes)}</h2><Badge value={p.status} /><span className="ml-auto text-muted-foreground">{asDate(p.createdAt)}</span></div>
        <p>Order: {p.orderId}<br />Merchant: {p.externalReference}<br />PayHero: {p.reference || "Awaiting reference"} · M-Pesa: {p.receipt || "No receipt"}</p>
        <p>Channel {p.channelId} · {p.phone}</p>
        {p.issue && <p className="text-rose-800">{p.issue}</p>}
        {["PENDING","REVIEW"].includes(p.status) && <ActionForm action={checkPayment} label="Recheck with PayHero">
          <input type="hidden" name="id" value={p.id} />
          {!p.reference && <label className="block">PayHero reference from dashboard<input className={field} required name="reference" maxLength={255} /></label>}
        </ActionForm>}
      </article>)}
    </List>
  </>
}