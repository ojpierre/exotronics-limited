import { createHash } from "node:crypto"
import { sql } from "drizzle-orm"
import { db } from "@/lib/db"

// Atomic fixed windows shared by all serverless instances.
export async function withinLimit(scope: string, subject: string, limit: number) {
  const key = createHash("sha256").update(scope + ":" + subject).digest("hex")
  const result = await db.execute(sql`
    INSERT INTO auth_limits (key, attempts, expires_at)
    VALUES (${key}, 1, now() + interval '15 minutes')
    ON CONFLICT (key) DO UPDATE SET
      attempts = CASE WHEN auth_limits.expires_at <= now() THEN 1 ELSE auth_limits.attempts + 1 END,
      expires_at = CASE WHEN auth_limits.expires_at <= now() THEN now() + interval '15 minutes' ELSE auth_limits.expires_at END
    RETURNING attempts
  `)
  if (Math.random() < 0.01) await db.execute(sql`DELETE FROM auth_limits WHERE expires_at < now()`)
  return Number(result.rows[0].attempts) <= limit
}

export async function allowAuthRequest(scope: string, email: string, headers: Headers, limit: number) {
  // Only trust the platform-supplied client IP on Vercel.
  const ip = process.env.VERCEL ? headers.get("x-vercel-forwarded-for") : null
  if (ip && !(await withinLimit(scope + ":ip", ip, limit * 5))) return false
  return withinLimit(scope, email, limit)
}
