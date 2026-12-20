import Link from "next/link"
import { ArrowLeft, ArrowRight, Search } from "lucide-react"

export const panel = "rounded-2xl border bg-white p-4 sm:p-6"
export const field = "mt-1 block w-full min-w-0 rounded-xl border border-border-strong bg-white px-3 py-2.5 font-normal"
export const limit = 20
export type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> }
export function query(params: Awaited<PageProps["searchParams"]>) {
  const get = (key: string) => typeof params[key] === "string" ? params[key].trim().slice(0, 255) : ""
  const page = Math.min(100000, Math.max(1, parseInt(get("page"), 10) || 1))
  const q = get("q")
  return { q, pattern: "%" + q.replace(/[\\%_]/g, "\\$&") + "%", customer: get("customer"), status: get("status"), date: get("date"), page, offset: (page-1)*limit }
}
export function asDate(date: Date) {
  return date.toLocaleString("en-KE", { timeZone: "Africa/Nairobi", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
}
export function money(kes: number | null, usd?: string | null) {
  return kes != null ? "KES " + kes.toLocaleString("en-KE") : usd ? "USD " + usd : "Not priced"
}
export function Title({ children, caption }: { children: React.ReactNode; caption: string }) {
  return <div><h1 className="text-3xl font-extrabold">{children}</h1><p className="mt-2 text-muted-foreground">{caption}</p></div>
}
export function Badge({ value }: { value: string }) {
  const color = ["SUCCESS","PAID","DELIVERED","WON","PUBLISHED"].includes(value) ? "bg-pastel-sage text-emerald-950" :
    ["CANCELLED","REVIEW","FAILED"].includes(value) ? "bg-pastel-blush text-rose-900" : "bg-pastel-sky text-slate-800"
  return <span className={"inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize " + color}>{value.toLowerCase()}</span>
}
export function List({ filters, count, placeholder, statuses, dates, children }: {
  filters: ReturnType<typeof query>; count: number; placeholder: string; statuses?: readonly string[]; dates?: boolean; children: React.ReactNode
}) {
  const { q, page, status, date, customer } = filters
  const url = (n: number) => "?" + new URLSearchParams({ q, status, date, customer, page: String(n) })
  return (
    <section className="space-y-3">
      <form key={url(page)} className="flex flex-wrap items-end gap-2">
        {customer && <input type="hidden" name="customer" value={customer} />}
        <label className="min-w-44 flex-1">Search<input name="q" defaultValue={q} placeholder={placeholder} className={field} /></label>
        {statuses && <label>Status<select className={field} name="status" defaultValue={status}>
          <option value="">All</option>{statuses.map(s => <option key={s} value={s}>{s.replaceAll("_"," ")}</option>)}
        </select></label>}
        {dates && <label>Date (EAT)<input className={field} type="date" name="date" defaultValue={date} /></label>}
        <button className="flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-white"><Search size={15} />Filter</button>
        {(q || status || date) && <Link href="?" className="p-3 underline">Clear</Link>}
      </form>
      <div className="space-y-3 pt-2 [overflow-wrap:anywhere]">
        {!count && <div className={panel}>No records to display.</div>}
        {children}
      </div>
      {(page > 1 || count > limit) && <nav className="flex justify-between pt-3" aria-label="Pages">
        {page > 1 && <Link className="flex items-center gap-2" href={url(page-1)}><ArrowLeft size={15} />Previous</Link>}
        <span>Page {page}</span>
        {count > limit && <Link className="flex items-center gap-2" href={url(page+1)}>Next<ArrowRight size={15} /></Link>}
      </nav>}
    </section>
  )
}
