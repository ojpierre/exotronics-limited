"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useStore } from "@/lib/cart-context"
import { partnerTrustItems } from "@/lib/catalog"

export function HeroSection() {
  const { openDrawer } = useStore()

  return (
    <section className="relative bg-surface-dark text-white">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[82vh] lg:min-h-[88vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-exotronics.png"
            alt="Exotronics commercial workstation laptop and mobile hardware on dark stone desk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d0f]/92 via-[#0b0d0f]/68 to-[#0b0d0f]/28" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0f]/85 via-transparent to-[#0b0d0f]/45" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-32 pb-16 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="max-w-3xl"
          >
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/75 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Exotronics Limited · Commercial Systems & Integration
            </p>

            <h1 className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.5rem] font-normal leading-[1.06] tracking-[-0.02em] text-white">
              Hardware built for heavy workloads. Software installed by people who know how it works.
            </h1>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-[58ch] mt-6">
              Exotronics Limited equips growing businesses and modern homes with high-end laptops, commercial printers, smart living systems, and certified installations of Oracle, SAP, and Xero.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-9">
              <Link
                href="/hardware"
                className="inline-flex items-center gap-2.5 h-12 px-6 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover btn-press"
              >
                Shop Hardware
                <ArrowRight className="h-4 w-4 stroke-[1.75]" />
              </Link>
              <button
                type="button"
                onClick={() => openDrawer("quotes")}
                className="inline-flex items-center gap-2 h-12 px-6 rounded-[2px] border border-white/40 bg-white/5 text-white text-sm font-medium hover:bg-white/12 backdrop-blur-sm btn-press"
              >
                Request a Software Quote
              </button>
            </div>
          </motion.div>

          {/* Ogilvy Photo Caption Strip */}
          <div className="mt-12 lg:mt-16 pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/65 font-mono">
            <span>
              FIG. 01 — Exotronics ProWorkstation 16&quot; deployed pre-imaged with 3-year local on-site replacement warranty.
            </span>
            <span className="shrink-0 uppercase tracking-[0.1em] text-white/80">
              Hardware: Direct Checkout · Software: Custom Quote
            </span>
          </div>
        </div>
      </div>

      {/* Immediate Trust Bar Directly Underneath */}
      <div className="bg-card text-foreground border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground shrink-0">
              Certified Partners & SLA Standards
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap items-center gap-x-8 gap-y-3">
              {partnerTrustItems.map((item) => (
                <div key={item.label} className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-foreground tracking-[-0.01em] whitespace-nowrap">
                    {item.label}
                  </span>
                  <span className="hidden sm:inline text-xs text-muted-foreground whitespace-nowrap">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
