"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"
import { useStore } from "@/lib/cart-context"

const heroShortcuts = [
  { label: "Laptops & Printers", title: "Commercial Fleet", href: "/hardware" },
  { label: "Oracle · SAP · Xero", title: "ERP Install", href: "/software" },
  { label: "Lighting & Locks", title: "Smart Homes", href: "/smart-living" },
]

export function HeroSection() {
  const { openDrawer } = useStore()

  return (
    <section className="hero-pastel-wash pt-24 pb-12 lg:pt-28 lg:pb-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Bold Display Headline + Pills + 3 Shortcuts */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <h1 className="text-[2.6rem] sm:text-5xl lg:text-[3.7rem] font-extrabold uppercase leading-[1.03] tracking-[-0.03em] text-foreground">
              Hardware built
              <br />
              for real work.
            </h1>

            <p className="text-base text-muted-foreground leading-relaxed max-w-[44ch]">
              Commercial laptops, office printers, smart home kits, and certified Oracle, SAP & Xero installations.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/hardware"
                className="inline-flex h-11 px-6 items-center justify-center rounded-full bg-foreground text-white text-sm font-medium hover:bg-accent-hover btn-press"
              >
                Go to catalog
              </Link>
              <button
                type="button"
                onClick={() => openDrawer("quotes")}
                className="inline-flex h-11 px-6 items-center justify-center rounded-full bg-white text-foreground border border-border text-sm font-medium hover:bg-secondary btn-press"
              >
                Software quote
              </button>
            </div>

            {/* 3 Tiny White Shortcut Pills (exact reference pattern) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              {heroShortcuts.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white border border-black/[0.04] shadow-[0_6px_20px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-[transform,box-shadow] duration-200"
                >
                  <span className="min-w-0">
                    <span className="block text-[11px] text-muted-foreground truncate">
                      {item.label}
                    </span>
                    <span className="block text-xs font-semibold text-foreground mt-0.5 truncate">
                      {item.title}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground shrink-0" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Right: Rounded Studio Product Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-6"
          >
            <Link
              href="/product/iphone-17-pro"
              className="block relative aspect-[4/3] lg:aspect-[5/4] w-full rounded-[28px] overflow-hidden bg-[#eae9ec] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.16)] image-outline group"
            >
              <Image
                src="/images/prod-iphone-17-pro.png"
                alt="iPhone 17 Pro in natural titanium — available at Exotronics"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
