import bcrypt from "bcryptjs"
import { sql } from "drizzle-orm"
import { config } from "dotenv"
import { registerSchema } from "../lib/auth-validation"
import { users } from "../lib/db/schema"

config({ path: ".env.local" })

async function seedAdmin() {
  if (!process.env.DATABASE_URL) throw new Error("Configure DATABASE_URL.")
  const { db } = await import("../lib/db")
  const { name, email, password } = registerSchema.parse({
    email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD, name: "Shop Owner",
  })
  const [existing] = await db.select({ role: users.role }).from(users)
    .where(sql`lower(trim(${users.email})) = ${email}`).limit(1)
  if (existing?.role === "ADMIN") return console.log("Admin already exists; no changes made.")
  if (existing) throw new Error("Refusing to promote a public account.")
  await db.insert(users).values({ id: crypto.randomUUID(), name, email, role: "ADMIN", password: await bcrypt.hash(password, 12) })
  console.log("Owner created. Remove ADMIN_PASSWORD from your local environment.")
}

seedAdmin().catch(() => {
  console.error("Owner not created. Check the migration, credentials, password policy and email availability. Existing customers cannot be promoted by this script.")
  process.exitCode = 1
})
