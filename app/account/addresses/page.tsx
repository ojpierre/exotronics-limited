import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { AccountSidebar } from "@/components/account-sidebar"
import { AddressesList } from "@/components/addresses-list"
import { requireUser } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { addresses } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"


export default async function AddressesPage() {
  const user = await requireUser("/account/addresses")

  const userAddresses = await db.select().from(addresses).where(eq(addresses.userId, user.id)).orderBy(desc(addresses.createdAt))

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-24 lg:pt-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-20">
          <div className="mb-12">
            <h1 className="font-serif text-3xl lg:text-4xl mb-2">My Account</h1>
            <p className="text-muted-foreground">Manage your shipping addresses</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <AccountSidebar />

            <div className="flex-1">
              <AddressesList addresses={userAddresses} />
            </div>
          </div>
        </div>
      </main>
      <PremiumFooter />
    </>
  )
}
