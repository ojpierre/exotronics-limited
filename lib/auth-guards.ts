import { auth } from "@/auth"
import { redirect } from "next/navigation"

export async function requireUser(returnTo = "/account") {
  const session = await auth()
  if (!session?.user?.id) {
    redirect(returnTo === "/account" ? "/login" : "/login?returnTo=" + encodeURIComponent(returnTo))
  }
  return session.user
}

export async function requireAdmin() {
  const user = await requireUser("/admin")
  if (user.role !== "ADMIN") redirect("/account")
  return user
}
