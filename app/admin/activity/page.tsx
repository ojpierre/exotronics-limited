import { desc, eq, ilike, or } from "drizzle-orm"
import { requireAdmin } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { users, auditLog } from "@/lib/db/schema"
import { asDate, limit, List, panel, query, Title, type PageProps } from "../shared"

export default async function ActivityPage({ searchParams }: PageProps) {
  await requireAdmin()
  const f = query(await searchParams)
  const rows = await db.select({ event: auditLog, actor: users.name }).from(auditLog)
    .leftJoin(users,eq(users.id,auditLog.actorId))
    .where(f.q ? or(ilike(users.name,f.pattern),ilike(auditLog.action,f.pattern),ilike(auditLog.details,f.pattern)) : undefined)
    .orderBy(desc(auditLog.createdAt), auditLog.id).limit(limit+1).offset(f.offset)
  return <>
    <Title caption="Shop changes, newest first. Times are in Nairobi local time.">Activity</Title>
    <List filters={f} count={rows.length} placeholder="Action, reference or team member">
      {rows.slice(0,limit).map(({event, actor}) => <article key={event.id} className={panel}>
        <h2 className="font-bold">{event.action}</h2>
        <p className="my-1">{event.details}</p>
        <p className="text-muted-foreground">{actor || event.actorId} · {asDate(event.createdAt)}</p>
      </article>)}
    </List>
  </>
}