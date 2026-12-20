import { db } from "@/lib/db"
import { sql } from "drizzle-orm"
import bcrypt from "bcryptjs"
import { registerSchema } from "@/lib/auth-validation"
import { allowAuthRequest } from "@/lib/auth-limits"

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Expected JSON." }, { status: 415 })
  }
  const parsed = registerSchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0].message }, { status: 400 })
  const { name, email, password } = parsed.data
  try {
    if (!process.env.DATABASE_URL) throw new Error("Missing database")
    if (!(await allowAuthRequest("register", email, req.headers, 5))) {
      return Response.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 })
    }
    // The runtime login cannot write the role column. PostgreSQL defaults to USER.
    const inserted = await db.execute(sql`
      INSERT INTO users (id, name, email, password)
      VALUES (${crypto.randomUUID()}, ${name}, ${email}, ${await bcrypt.hash(password, 12)})
      ON CONFLICT DO NOTHING RETURNING id
    `)
    if (!inserted.rows.length) return Response.json({ error: "This email is already registered. Try signing in." }, { status: 409 })
    return Response.json({ success: true }, { status: 201 })
  } catch {
    return Response.json({ error: "Registration is temporarily unavailable." }, { status: 503 })
  }
}
