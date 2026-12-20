"use client"

import { useState, useTransition } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Boxes, ClipboardList, CreditCard, LayoutDashboard, MessagesSquare, Users, History } from "lucide-react"

const sections = [
  ["Overview", "/admin", LayoutDashboard],
  ["Orders", "/admin/orders", ClipboardList],
  ["Products", "/admin/products", Boxes],
  ["Payments", "/admin/payments", CreditCard],
  ["Customers", "/admin/customers", Users],
  ["Quotes", "/admin/quotes", MessagesSquare],
  ["Activity", "/admin/activity", History],
] as const

export function AdminNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Shop admin" className="flex min-w-0 gap-1 overflow-x-auto pb-2 lg:sticky lg:top-8 lg:flex-col lg:self-start">
      {sections.map(([label, href, Icon]) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
          className="flex items-center gap-3 rounded-full px-4 py-3 font-semibold text-muted-foreground hover:bg-white aria-[current=page]:bg-primary aria-[current=page]:text-white">
          <Icon size={17} />{label}
        </Link>
      ))}
    </nav>
  )
}

export function ActionForm({ action, label, children }: {
  action: (form: FormData) => Promise<{ error?: string; message?: string }>
  label: string
  children?: React.ReactNode
}) {
  const [result, setResult] = useState<{ error?: string; message?: string }>({})
  const [pending, startTransition] = useTransition()
  return (
    <form className="space-y-3" onSubmit={event => {
      event.preventDefault()
      if (pending) return
      const form = event.currentTarget
      const data = new FormData(form)
      setResult({})
      startTransition(async () => {
        const response = await action(data)
        setResult(response)
        if (!response.error) form.reset()
      })
    }}>
      {children}
      <div className="flex flex-wrap items-center gap-3">
        <button disabled={pending} className="cursor-pointer rounded-full bg-primary px-5 py-2.5 font-semibold text-white hover:bg-accent-hover disabled:opacity-50">
          {pending ? "Please wait…" : label}
        </button>
        <span role="status" className={result.error ? "text-red-700" : "text-emerald-800"}>{result.error || result.message}</span>
      </div>
    </form>
  )
}
