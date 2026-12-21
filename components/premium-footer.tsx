"use client"

import Link from "next/link"
import { useStore } from "@/lib/cart-context"

export function PremiumFooter() {
  const { openDrawer } = useStore()

  return (
    <footer className="bg-surface-soft border-t border-border">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="text-lg font-extrabold tracking-[0.08em] uppercase text-foreground inline-block">
              Exotronics
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Commercial laptops, office printers, smart homes, and certified Oracle, SAP & Xero installs.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Oracle", "SAP", "Xero"].map((p) => (
                <span key={p} className="px-3 py-1 rounded-full bg-white border border-border text-xs font-medium">
                  {p} Partner
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Hardware</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/hardware?category=Laptops" className="hover:opacity-65">Laptops</Link></li>
              <li><Link href="/hardware?category=Printers" className="hover:opacity-65">Printers</Link></li>
              <li><Link href="/hardware?category=Displays+%26+Tablets" className="hover:opacity-65">Displays</Link></li>
              <li><Link href="/hardware?category=Mobile+%26+Audio" className="hover:opacity-65">Mobile & Audio</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Software</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/software/oracle" className="hover:opacity-65">Oracle</Link></li>
              <li><Link href="/software/sap" className="hover:opacity-65">SAP</Link></li>
              <li><Link href="/software/xero" className="hover:opacity-65">Xero</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/smart-living" className="hover:opacity-65">Smart Living</Link></li>
              <li><Link href="/solutions" className="hover:opacity-65">SLA & Warranty</Link></li>
              <li><Link href="/about" className="hover:opacity-65">About</Link></li>
              <li><Link href="/checkout" className="hover:opacity-65">Checkout</Link></li>
              <li><Link href="/track" className="hover:opacity-65">Track order</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Talk to Us</h3>
            <p className="text-sm text-muted-foreground">engineers@exotronics.ltd</p>
            <button
              type="button"
              onClick={() => openDrawer("quotes")}
              className="inline-flex h-9 px-4 items-center rounded-full bg-foreground text-white text-xs font-semibold hover:bg-accent-hover btn-press"
            >
              Book a Demo
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Exotronics Limited.</p>
          <p>Direct specialist access · 24h custom quotes</p>
        </div>
      </div>
    </footer>
  )
}
