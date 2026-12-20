import { AuthForm } from "@/components/auth-form"
import { safeReturnPath } from "@/lib/auth-validation"

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
  return <AuthForm mode="register" returnTo={safeReturnPath((await searchParams).returnTo)} />
}
