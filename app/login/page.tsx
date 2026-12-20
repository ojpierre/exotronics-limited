import { AuthForm } from "@/components/auth-form"
import { safeReturnPath } from "@/lib/auth-validation"

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ returnTo?: string; changed?: string; created?: string }> }) {
  const query = await searchParams
  return <AuthForm mode="login" returnTo={safeReturnPath(query.returnTo)} created={query.created === "1"} changed={query.changed === "1"} />
}
