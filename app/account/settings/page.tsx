import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { AccountSidebar } from "@/components/account-sidebar"
import { AuthForm } from "@/components/auth-form"
import { requireUser } from "@/lib/auth-guards"

export default async function SettingsPage() {
  await requireUser("/account/settings")
  return <>
    <Navigation />
    <main className="mx-auto min-h-screen max-w-7xl px-6 pb-20 pt-32">
      <div className="flex flex-col gap-12 lg:flex-row">
        <AccountSidebar />
        <section className="w-full max-w-md">
          <AuthForm mode="change" />
          <p className="mt-4 text-sm text-muted-foreground">Changing your password signs you out on all devices.</p>
        </section>
      </div>
    </main>
    <PremiumFooter />
  </>
}
