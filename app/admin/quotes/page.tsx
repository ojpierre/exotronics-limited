import { and, desc, eq, ilike, inArray, or } from "drizzle-orm"
import { z } from "zod"
import { requireAdmin } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { quotes } from "@/lib/db/schema"
import { updateQuote } from "../actions"
import { ActionForm } from "../controls"
import { quoteStates } from "../rules"
import { asDate, Badge, field, limit, List, panel, query, Title, type PageProps } from "../shared"

const quoteBrief = z.object({
  serviceType: z.string(),
  title: z.string(),
  companySize: z.string().nullish(),
  bottleneck: z.string().nullish(),
  notes: z.string().nullish(),
})

function Brief({ raw }: { raw: string }) {
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return <p className="whitespace-pre-wrap">{raw}</p>
  }
  const parsed = quoteBrief.safeParse(value)
  if (!parsed.success) return <p>Request details unavailable. Contact the customer for more information.</p>
  const { serviceType, title, companySize, bottleneck, notes } = parsed.data
  const fields = [["Company size", companySize], ["Current challenge", bottleneck], ["Customer notes", notes]]
  return (
    <section className="rounded-xl bg-surface-soft p-4">
      <p className="text-xs font-semibold text-muted-foreground">{serviceType}</p>
      <h3 className="mt-1 text-base font-bold">{title}</h3>
      <dl>
        {fields.map(([label, description]) => description && <div key={label} className="mt-3">
          <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
          <dd className="mt-1 whitespace-pre-wrap">{description}</dd>
        </div>)}
      </dl>
    </section>
  )
}

export default async function QuotesPage({ searchParams }: PageProps) {
  await requireAdmin()
  const f = query(await searchParams)
  const rows = await db.select().from(quotes).where(and(
    f.q ? or(ilike(quotes.name,f.pattern), ilike(quotes.email,f.pattern), ilike(quotes.brief,f.pattern)) : undefined,
    f.status === "OPEN" ? inArray(quotes.status,["NEW","CONTACTED"]) : f.status ? eq(quotes.status,f.status) : undefined
  )).orderBy(desc(quotes.createdAt),quotes.id).limit(limit+1).offset(f.offset)
  return <>
    <Title caption="Follow up on software and service requests separately from paid orders.">Quotes</Title>
    <List filters={f} count={rows.length} placeholder="Customer, email or request" statuses={["OPEN",...quoteStates]}>
      {rows.slice(0,limit).map(q => <article key={q.id} className={panel + " space-y-3"}>
        <div className="flex flex-wrap items-center gap-3"><h2 className="font-bold">{q.name}</h2><Badge value={q.status} /><span className="ml-auto text-muted-foreground">{asDate(q.createdAt)}</span></div>
        <a className="underline" href={"mailto:" + q.email}>{q.email}</a>
        <Brief raw={q.brief} />
        <ActionForm key={q.status} action={updateQuote} label="Update quote">
          <input type="hidden" name="id" value={q.id} /><input type="hidden" name="previous" value={q.status} />
          <label className="block max-w-56">Follow-up status<select name="status" className={field} defaultValue={q.status}>{quoteStates.map(s => <option key={s}>{s}</option>)}</select></label>
        </ActionForm>
      </article>)}
    </List>
  </>
}
