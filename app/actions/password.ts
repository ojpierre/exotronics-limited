"use server"

import { createHash, randomBytes } from "node:crypto"
import bcrypt from "bcryptjs"
import { and, eq, gt, sql } from "drizzle-orm"
import { headers } from "next/headers"
import { after } from "next/server"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema"
import { requireUser } from "@/lib/auth-guards"
import { emailSchema, passwordSchema } from "@/lib/auth-validation"
import { allowAuthRequest, withinLimit } from "@/lib/auth-limits"

const digest = (token: string) => createHash("sha256").update(token).digest("hex")

export async function requestReset(email: string) {
  const parsed = emailSchema.safeParse(email)
  if (!parsed.success) return "Enter a valid email address."
  const { AUTH_URL, RESEND_API_KEY, AUTH_EMAIL_FROM, DATABASE_URL } = process.env
  if (!AUTH_URL || !RESEND_API_KEY || !AUTH_EMAIL_FROM || !DATABASE_URL) return "Password recovery is not configured."
  const url = new URL("/reset-password", AUTH_URL)
  if (url.protocol !== "https:" && url.hostname !== "localhost") return "Password recovery requires HTTPS."
  if (!(await allowAuthRequest("recover", parsed.data, await headers(), 3))) return null
  // Respond identically for unknown addresses; never build links from untrusted Host headers.
  after(async () => {
    try {
      const token = randomBytes(32).toString("hex")
      const rows = await db.update(users).set({
        resetHash: digest(token), resetExpires: new Date(Date.now() + 30 * 60_000),
      }).where(sql`lower(trim(${users.email})) = ${parsed.data}`).returning({ id: users.id })
      if (!rows.length) return
      url.hash = token
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: AUTH_EMAIL_FROM, to: [parsed.data], subject: "Reset your Exotronics password",
          text: "Use this link within 30 minutes to reset your password: " + url.href +
            "\n\nIf you did not request a reset, you can ignore this email.",
        }),
        signal: AbortSignal.timeout(10000),
      })
      if (!result.ok) console.error("Password reset delivery failed:", result.status)
    } catch {
      console.error("Password reset delivery unavailable.")
    }
  })
  return null
}

function changedCredentials(password: string) {
  return {
    password, resetHash: null, resetExpires: null, updatedAt: new Date(),
    sessionVersion: sql`${users.sessionVersion} + 1`,
  }
}

export async function resetPassword(token: string, password: string) {
  const valid = passwordSchema.safeParse(password)
  if (!valid.success) return valid.error.issues[0].message
  const invalid = "This link is invalid or expired. Request a new one."
  if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) return invalid
  const match = and(eq(users.resetHash, digest(token)), gt(users.resetExpires, sql`now()`))
  const [user] = await db.select({ id: users.id }).from(users).where(match).limit(1)
  if (!user) return invalid
  // Re-check token and expiry in the same write to prevent a concurrent replay.
  const rows = await db.update(users).set(changedCredentials(await bcrypt.hash(password, 12)))
    .where(match).returning({ id: users.id })
  return rows.length ? null : invalid
}

export async function changePassword(current: string, password: string) {
  const user = await requireUser()
  const valid = passwordSchema.safeParse(password)
  if (!valid.success) return valid.error.issues[0].message
  if (!(await withinLimit("change", user.id, 8))) return "Too many attempts. Try again in 15 minutes."
  const [record] = await db.select({ password: users.password }).from(users).where(eq(users.id, user.id))
  if (!record || typeof current !== "string" || !(await bcrypt.compare(current, record.password))) {
    return "The current password is incorrect."
  }
  const rows = await db.update(users).set(changedCredentials(await bcrypt.hash(password, 12)))
    .where(and(eq(users.id, user.id), eq(users.password, record.password))).returning({ id: users.id })
  return rows.length ? null : "Your credentials changed. Please sign in again."
}
