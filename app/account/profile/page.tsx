import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { AccountSidebar } from "@/components/account-sidebar"
import { ProfileForm } from "@/components/profile-form"
import { auth } from "@/auth"
import { db } from "@/lib/db"
import { users } from "@/lib/db/schema"
import { eq } from "drizzle-orm"
import { redirect } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export default async function ProfilePage() {
  const session = await auth()
  
  if (!session?.user?.id) {
    redirect("/login")
  }

  const userRecord = await db.select().from(users).where(eq(users.id, session.user.id)).limit(1)
  const user = userRecord[0]

  if (!user) {
    redirect("/login")
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-24 lg:pt-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-20">
          <div className="mb-12">
            <h1 className="font-serif text-3xl lg:text-4xl mb-2">My Account</h1>
            <p className="text-muted-foreground">Manage your profile and preferences</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <AccountSidebar />

            <div className="flex-1">
              <div className="max-w-2xl">
                <h2 className="font-serif text-2xl mb-8">Personal Information</h2>
                
                <ProfileForm user={user} />

                {/* Password section */}
                <div className="mt-16 pt-16 border-t border-border">
                  <h2 className="font-serif text-2xl mb-8">Change Password</h2>

                  <form className="space-y-6">
                    <div>
                      <Label
                        htmlFor="currentPassword"
                        className="text-xs tracking-wide uppercase text-muted-foreground"
                      >
                        Current Password
                      </Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        className="mt-2 border-border/50 focus:border-foreground"
                      />
                    </div>

                    <div>
                      <Label htmlFor="newPassword" className="text-xs tracking-wide uppercase text-muted-foreground">
                        New Password
                      </Label>
                      <Input
                        id="newPassword"
                        type="password"
                        className="mt-2 border-border/50 focus:border-foreground"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="confirmPassword"
                        className="text-xs tracking-wide uppercase text-muted-foreground"
                      >
                        Confirm New Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        className="mt-2 border-border/50 focus:border-foreground"
                      />
                    </div>

                    <div className="pt-4">
                      <Button
                        variant="outline"
                        type="button"
                        className="px-8 py-6 text-sm tracking-[0.15em] uppercase bg-transparent"
                      >
                        Update Password
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <PremiumFooter />
    </>
  )
}
