import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { requireAdmin } from "@/lib/auth-guards"
import { AdminNav } from "./controls"

export const metadata = { title: "Shop admin | Exotronics", robots: { index: false, follow: false } }

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin()
  return (
    <div className="min-h-screen bg-surface-soft text-sm">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-5 sm:px-8">
          <Link href="/admin" className="text-base font-extrabold uppercase tracking-widest">Exotronics</Link>
          <span className="hidden border-l pl-4 text-muted-foreground sm:block">Shop admin</span>
          <Link href="/" className="ml-auto flex items-center gap-1 font-medium hover:underline">
            Shop <ArrowUpRight size={16} />
          </Link>
          <Link href="/account" title="My account" className="flex size-10 items-center justify-center rounded-full bg-pastel-lilac font-bold uppercase" aria-label="My account">
            {user.name?.slice(0, 1) || "A"}
          </Link>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 sm:px-8 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10 lg:py-10">
        <AdminNav />
        <main className="min-w-0 space-y-6 pb-12">{children}</main>
      </div>
    </div>
  )
}
