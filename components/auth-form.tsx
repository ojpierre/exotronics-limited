"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { getSession, signIn, signOut } from "next-auth/react"
import { Eye, EyeOff } from "lucide-react"
import { changePassword, requestReset, resetPassword } from "@/app/actions/password"
import { loginSchema, registerSchema } from "@/lib/auth-validation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const labels = {
  login: ["Welcome back", "Sign in"],
  register: ["Create your account", "Create account"],
  forgot: ["Forgot your password?", "Send reset link"],
  reset: ["Choose a new password", "Reset password"],
  change: ["Change password", "Update password"],
}

export function AuthForm({ mode, returnTo = "", created = false, changed = false }: {
  mode: keyof typeof labels; returnTo?: string; created?: boolean; changed?: boolean
}) {
  const [busy, setBusy] = useState(false)
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  const suffix = returnTo ? "?returnTo=" + encodeURIComponent(returnTo) : ""
  const isChange = mode === "change" || mode === "reset"
  const [heading, button] = labels[mode]

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const data = new FormData(e.currentTarget)
    const email = String(data.get("email") || "")
    const password = String(data.get("password") || "")
    setBusy(true)
    setError("")
    try {
      if (mode === "forgot") {
        const issue = await requestReset(email)
        if (issue) return setError(issue)
        return setSent(true)
      }
      if (isChange) {
        if (password !== data.get("confirm")) return setError("The passwords do not match.")
        const issue = mode === "reset"
          ? await resetPassword(window.location.hash.slice(1), password)
          : await changePassword(String(data.get("current")), password)
        if (issue) return setError(issue)
        await signOut({ redirect: false })
        window.location.replace("/login?changed=1")
        return
      }
      const parsed = (mode === "login" ? loginSchema : registerSchema).safeParse({ name: data.get("name"), email, password })
      if (!parsed.success) return setError(parsed.error.issues[0].message)
      if (mode === "register") {
        const response = await fetch("/api/register", {
          method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data),
        })
        if (!response.ok) return setError((await response.json()).error || "Unable to create your account.")
        window.location.assign("/login" + (suffix ? suffix + "&" : "?") + "created=1")
        return
      }
      const result = await signIn("credentials", { ...parsed.data, redirect: false })
      if (!result?.ok || result.error) {
        return setError(result?.error === "CredentialsSignin"
          ? "Check your email and password. After repeated attempts, wait 15 minutes."
          : "Sign-in is temporarily unavailable.")
      }
      const session = await getSession()
      if (!session?.user) return setError("Could not start a session. Please try again.")
      window.location.replace(returnTo || (session.user.role === "ADMIN" ? "/admin" : "/account"))
    } catch {
      setError("We couldn't complete your request. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  const form = (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">{heading}</h1>
      {created && <p role="status">Your account is ready. Sign in to continue.</p>}
      {changed && <p role="status">Password updated. Sign in again on each device.</p>}
      {sent ? <p role="status">If the address is registered, a reset link will arrive shortly. It expires in 30 minutes.</p> : (
        <form onSubmit={submit} className="space-y-5">
          {mode === "register" && <label className="block text-sm font-medium">Full name<Input name="name" autoComplete="name" required minLength={2} maxLength={255} className="mt-2" /></label>}
          {!isChange && <label className="block text-sm font-medium">Email<Input type="email" name="email" autoComplete="email" required maxLength={255} className="mt-2" /></label>}
          {mode === "change" && <label className="block text-sm font-medium">Current password<Input name="current" type="password" autoComplete="current-password" required className="mt-2" /></label>}
          {mode !== "forgot" && <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">{isChange ? "New password" : "Password"}</label>
            <div className="relative">
              <Input id="password" name="password" type={visible ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} required className="pr-12" />
              <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 px-3">
                {visible ? <EyeOff size={17}/> : <Eye size={17}/>}
              </button>
            </div>
            {mode === "login" ? <Link href="/forgot-password" className="text-sm underline">Forgot password?</Link> : <p className="text-xs text-muted-foreground">Use at least 10 characters.</p>}
          </div>}
          {isChange && <label className="block text-sm font-medium">Confirm password<Input name="confirm" type="password" autoComplete="new-password" required className="mt-2" /></label>}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <Button className="w-full" type="submit" disabled={busy}>{busy ? "Please wait…" : button}</Button>
        </form>
      )}
      {mode === "login" ? <p className="text-sm">New here? <Link className="underline" href={"/register" + suffix}>Create an account</Link></p>
        : mode !== "change" && <Link className="block text-sm underline" href={"/login" + suffix}>Back to sign in</Link>}
      {mode === "reset" && <Link className="block text-sm underline" href="/forgot-password">Request another link</Link>}
    </div>
  )
  if (mode === "change") return form
  return <main className="min-h-screen bg-surface-soft px-5 py-20">
    <div className="mx-auto max-w-md">
      <Link href="/" className="mb-8 block text-xl font-extrabold tracking-tight">Exotronics</Link>
      <div className="rounded-3xl border bg-background p-6 shadow-sm sm:p-10">{form}</div>
    </div>
  </main>
}
