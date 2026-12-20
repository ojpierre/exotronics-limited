import Link from "next/link"
import { desc, eq, ilike, or, and } from "drizzle-orm"
import { requireAdmin } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema"
import { asDate, limit, List, panel, query, Title, type PageProps } from "../shared"

export default async function CustomersPage({ searchParams }: PageProps) {
  await requireAdmin()
  const f = query(await searchParams)
  const rows = await db.select({ id: users.id, name: users.name, email: users.email, phone: users.phone, createdAt: users.createdAt })
    .from(users).where(and(eq(users.role,"USER"), f.q ? or(ilike(users.name,f.pattern), ilike(users.email,f.pattern), ilike(users.phone,f.pattern)) : undefined))
    .orderBy(desc(users.createdAt), users.id).limit(limit+1).offset(f.offset)
  return <>
    <Title caption="Registered customers. Guest contact details stay with their orders.">Customers</Title>
    <List filters={f} count={rows.length} placeholder="Name, email or phone">
      {rows.slice(0,limit).map(u => <article key={u.id} className={panel + " flex flex-wrap items-center justify-between gap-4"}>
        <div><h2 className="font-bold">{u.name}</h2><p>{u.email} {u.phone}</p><p className="text-muted-foreground">Joined {asDate(u.createdAt)}</p></div>
        <Link href={"/admin/orders?customer=" + encodeURIComponent(u.id)} className="font-semibold underline">Order history</Link>
      </article>)}
    </List>
  </>
}