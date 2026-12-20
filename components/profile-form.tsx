"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { updateProfile } from "@/app/actions/account"
import { toast } from "sonner"

type Profile = { name: string; email: string; phone: string | null; birthday: string | null }

export function ProfileForm({ user }: { user: Profile }) {
  const [isPending, setIsPending] = useState(false)

  async function action(formData: FormData) {
    setIsPending(true)
    try {
      await updateProfile(formData)
      toast.success("Profile updated successfully")
    } catch {
      toast.error("Failed to update profile")
    } finally {
      setIsPending(false)
    }
  }

  // Split name into first and last for the UI if possible
  const nameParts = (user?.name || "").split(" ")
  const defaultFirstName = nameParts[0] || ""
  const defaultLastName = nameParts.slice(1).join(" ") || ""

  return (
    <form action={action} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="firstName" className="text-xs tracking-wide uppercase text-muted-foreground">
            First Name
          </Label>
          <Input
            id="firstName"
            name="firstName"
            defaultValue={defaultFirstName}
            required
            className="mt-2 border-border/50 focus:border-foreground"
          />
        </div>
        <div>
          <Label htmlFor="lastName" className="text-xs tracking-wide uppercase text-muted-foreground">
            Last Name
          </Label>
          <Input
            id="lastName"
            name="lastName"
            defaultValue={defaultLastName}
            className="mt-2 border-border/50 focus:border-foreground"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="email" className="text-xs tracking-wide uppercase text-muted-foreground">
          Email Address
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={user.email}
          readOnly
          className="mt-2 border-border/50 focus:border-foreground"
        />
      </div>

      <div>
        <Label htmlFor="phone" className="text-xs tracking-wide uppercase text-muted-foreground">
          Phone Number
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          defaultValue={user.phone || ""}
          className="mt-2 border-border/50 focus:border-foreground"
        />
      </div>

      <div>
        <Label htmlFor="birthday" className="text-xs tracking-wide uppercase text-muted-foreground">
          Birthday
        </Label>
        <Input
          id="birthday"
          name="birthday"
          type="date"
          defaultValue={user.birthday || ""}
          className="mt-2 border-border/50 focus:border-foreground"
        />
      </div>

      <div className="pt-4">
        <Button 
          type="submit" 
          disabled={isPending}
          className="px-8 py-6 text-sm tracking-[0.15em] uppercase"
        >
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  )
}
