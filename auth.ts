import NextAuth, { type DefaultSession } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { db } from "./lib/db"
import { users } from "./lib/db/schema"
import { eq, sql } from "drizzle-orm"
import bcrypt from "bcryptjs"
import { loginSchema } from "./lib/auth-validation"
import { allowAuthRequest } from "./lib/auth-limits"

type Role = "USER" | "ADMIN"
declare module "next-auth" {
  interface User { role: Role; sessionVersion: number }
  interface Session { user: { id: string; role: Role } & DefaultSession["user"] }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: { type: "email" }, password: { type: "password" } },
      async authorize(credentials, request) {
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success || !process.env.DATABASE_URL) return null
        const { email, password } = parsed.data
        if (!(await allowAuthRequest("login", email, request.headers, 10))) return null
        const [user] = await db.select().from(users).where(sql`lower(trim(${users.email})) = ${email}`).limit(1)
        const matches = await bcrypt.compare(password, user?.password ?? "$2a$12$h6M6x3oaJCNv3QMthLWDOeAq1DfzeesCqmxZNz/rKzOXVW6dzzP6u")
        if (!user || !matches) return null
        const { id, name, role, sessionVersion } = user
        return { id, name, email, role, sessionVersion }
      },
    }),
  ],
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id
        token.sessionVersion = user.sessionVersion
        token.role = user.role
        return token
      }
      if (!token.sub || !process.env.DATABASE_URL) return null
      // Every server-side auth() checks the live role and revocation version.
      const [account] = await db.select({
        role: users.role, name: users.name, email: users.email, version: users.sessionVersion,
      }).from(users).where(eq(users.id, token.sub)).limit(1)
      if (!account || token.sessionVersion !== account.version) return null
      return { ...token, role: account.role, name: account.name, email: account.email }
    },
    session({ session, token }) {
      session.user.role = token.role === "ADMIN" ? "ADMIN" : "USER"
      session.user.id = token.sub!
      return session
    },
  },
  pages: { signIn: "/login" },
})
