import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { AccountSidebar } from "@/components/account-sidebar"
import { ProfileForm } from "@/components/profile-form"
import { requireUser } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema"
import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"

export default async function ProfilePage() {
  const account = await requireUser()
  const [profile] = await db.select({
    name: users.name, email: users.email, phone: users.phone, birthday: users.birthday,
  }).from(users).where(eq(users.id, account.id)).limit(1)
  if (!profile) redirect("/login")

  return <>
    <Navigation />
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-20 pt-32">
      <h1 className="mb-12 text-3xl font-bold tracking-tight">My account</h1>
      <div className="flex flex-col gap-12 lg:flex-row">
        <AccountSidebar />
        <section className="w-full max-w-2xl">
          <h2 className="mb-8 text-2xl font-semibold">Personal information</h2>
          <ProfileForm user={profile} />
        </section>
      </div>
    </main>
    <PremiumFooter />
  </>
}
