"use client"

import Link from "next/link"
import { useStore } from "@/lib/cart-context"

export function PremiumFooter() {
  const { openDrawer } = useStore()

  return (
    <footer className="bg-surface-dark text-surface-dark-foreground border-t border-surface-dark-border">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-baseline gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-accent translate-y-[-2px]" />
              <span className="font-serif text-2xl font-medium tracking-[-0.02em]">
                Exotronics
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-surface-dark-muted">
                Limited
              </span>
            </Link>
            <p className="text-sm text-surface-dark-muted leading-relaxed max-w-sm">
              Commercial laptops, heavy-duty printers, smart living systems, and certified installations of Oracle, SAP, and Xero. One accountable partner from purchase to ongoing SLA support.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Oracle Partner", "SAP Partner", "Xero Advisor"].map((badge) => (
                <span
                  key={badge}
                  className="font-mono text-[11px] uppercase tracking-[0.06em] px-2.5 py-1 border border-surface-dark-border text-surface-dark-muted rounded-[2px]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Hardware */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-surface-dark-muted">
              Hardware
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/hardware?category=Laptops" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  High-End Laptops
                </Link>
              </li>
              <li>
                <Link href="/hardware?category=Printers" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Enterprise Printers
                </Link>
              </li>
              <li>
                <Link href="/hardware?category=Accessories" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Docks & Rack UPS
                </Link>
              </li>
              <li>
                <Link href="/smart-living" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Smart Living Kits
                </Link>
              </li>
            </ul>
          </div>

          {/* Enterprise Software */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-surface-dark-muted">
              Software
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/software/oracle" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Oracle Solutions
                </Link>
              </li>
              <li>
                <Link href="/software/sap" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  SAP Implementation
                </Link>
              </li>
              <li>
                <Link href="/software/xero" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Xero Setup & Migration
                </Link>
              </li>
              <li>
                <Link href="/software#selector" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Software Selector
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-surface-dark-muted">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/solutions" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Installation & SLA
                </Link>
              </li>
              <li>
                <Link href="/solutions#faq" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="text-surface-dark-foreground/85 hover:text-white transition-colors">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Engineer Line */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-surface-dark-muted">
              Engineering Desk
            </h3>
            <p className="text-sm text-surface-dark-foreground/85 leading-relaxed tabular-nums">
              Mon–Fri, 08:00–18:00<br />
              Showroom & Test Bench<br />
              engineers@exotronics.ltd
            </p>
            <button
              type="button"
              onClick={() => openDrawer("quotes")}
              className="inline-flex h-9 px-4 items-center rounded-[2px] border border-surface-dark-border text-xs font-mono uppercase tracking-[0.08em] hover:border-accent hover:text-white transition-colors btn-press"
            >
              Request Quote
            </button>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-surface-dark-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-surface-dark-muted">
          <p>© {new Date().getFullYear()} Exotronics Limited. All hardware and installation warranties serviced in-house.</p>
          <p className="font-mono uppercase tracking-[0.08em]">
            No pushy sales calls · Direct specialist access
          </p>
        </div>
      </div>
    </footer>
  )
}
