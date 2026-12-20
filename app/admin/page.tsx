import Link from "next/link"
import { ArrowUpRight, Boxes, ClipboardList, CreditCard, MessagesSquare, Users } from "lucide-react"
import { and, count, desc, eq, inArray, sql } from "drizzle-orm"
import { requireAdmin } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { orders, payments, products, quotes, users } from "@/lib/db/schema"
import { lowStock } from "./rules"
import { asDate, Badge, money, panel, Title } from "./shared"

export default async function AdminPage() {
  await requireAdmin()
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Africa/Nairobi" }).format(new Date())
  const [[sales],[packing],[unresolved],[low],[open],[customers],[allOrders],recent] = await Promise.all([
    db.select({ total: sql<number>`coalesce(sum(${orders.totalKes}),0)`.mapWith(Number) }).from(orders)
      .where(and(eq(orders.paymentStatus,"PAID"),sql`(${orders.createdAt} AT TIME ZONE 'UTC' AT TIME ZONE 'Africa/Nairobi')::date = ${today}::date`)),
    db.select({ n: count() }).from(orders).where(and(eq(orders.status,"PENDING"),eq(orders.paymentStatus,"PAID"))),
    db.select({ n: count() }).from(payments).where(inArray(payments.status,["PENDING","REVIEW"])),
    db.select({ n: count() }).from(products).where(sql`${products.active} AND ${products.stock} - ${products.reserved} <= ${lowStock}`),
    db.select({ n: count() }).from(quotes).where(inArray(quotes.status,["NEW","CONTACTED"])),
    db.select({ n: count() }).from(users).where(eq(users.role,"USER")),
    db.select({ n: count() }).from(orders),
    db.select({ id: orders.id, name: orders.customerName, createdAt: orders.createdAt, totalKes: orders.totalKes, totalUsd: orders.totalUsd, status: orders.status })
      .from(orders).orderBy(desc(orders.createdAt)).limit(6),
  ])
  const cards = [
    ["Ready to pack",packing.n,"orders?status=TO_PACK",ClipboardList,"bg-pastel-sage"],
    ["Unresolved payments",unresolved.n,"payments?status=UNRESOLVED",CreditCard,"bg-pastel-peach"],
    ["Low stock",low.n,"products?status=LOW",Boxes,"bg-pastel-blush"],
    ["Open quotes",open.n,"quotes?status=OPEN",MessagesSquare,"bg-pastel-lilac"],
    ["Customers",customers.n,"customers",Users,"bg-pastel-sky"],
    ["All orders",allOrders.n,"orders",ClipboardList,"bg-pastel-stone"],
  ] as const
  return <>
    <Title caption="Today's orders and work awaiting your attention.">Shop overview</Title>
    <Link className="flex items-center justify-between rounded-2xl bg-primary p-6 text-white sm:p-8" href={"/admin/orders?status=PAID&date=" + today}>
      <div>
        <p className="font-medium text-white/80">Paid orders placed today · Nairobi</p>
        <p className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">{money(sales.total)}</p>
      </div>
      <ArrowUpRight size={24} />
    </Link>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {cards.map(([label,value,path,Icon,color]) => <Link key={path} href={"/admin/" + path} className={panel + " transition-shadow hover:shadow-md"}>
        <div className="flex items-center justify-between">
          <span className={"rounded-full p-2.5 " + color}><Icon size={18} /></span>
          <ArrowUpRight size={16} className="text-muted-foreground" />
        </div>
        <p className="mb-1 mt-4 text-2xl font-bold tabular-nums">{value}</p>
        <p className="text-muted-foreground">{label}</p>
      </Link>)}
    </div>
    <section className={panel}>
      <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold">Recent orders</h2><Link href="/admin/orders" className="underline">See all</Link></div>
      {!recent.length && <p className="text-muted-foreground">No orders yet. New orders will appear here.</p>}
      {recent.map(o => <Link key={o.id} href={"/admin/orders?q=" + encodeURIComponent(o.id)} className="flex flex-wrap items-center gap-3 border-t py-4 hover:underline">
        <span className="min-w-36 flex-1 [overflow-wrap:anywhere]"><strong>{o.name || o.id}</strong><span className="block text-xs text-muted-foreground">{asDate(o.createdAt)}</span></span>
        <span className="tabular-nums">{money(o.totalKes,o.totalUsd)}</span><Badge value={o.status} />
      </Link>)}
    </section>
  </>
}