"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { hardwareProducts, softwareSolutions, type HardwareCategory } from "@/lib/catalog"
import { HardwareCard } from "./hardware-card"
import { SoftwareSelector } from "./software-selector"
import { useStore } from "@/lib/cart-context"

const pillars = [
  {
    index: "01",
    flowBadge: "Direct E-Commerce",
    title: "High-End Hardware",
    headline: "Stop paying for downtime caused by cheap hardware.",
    body: "A slow laptop costs your team hours every week. A jammed printer stalls an entire office. We stock vetted, commercial-grade machines built to run all day under heavy loads, backed by full local warranty and fast replacement.",
    image: "/images/laptop-workstation.png",
    caption: "Exotronics stocks commercial laptops and 120,000-page laser printers ready to ship in 2–5 business days.",
    cta: "Browse Laptops & Printers",
    href: "/hardware",
  },
  {
    index: "02",
    flowBadge: "Consultative Quote",
    title: "Enterprise Software",
    headline: "Good software fails when it is poorly installed. We make sure yours pays for itself.",
    body: "Buying a license is the easy part. Making Oracle, SAP, or Xero fit your exact accounting, inventory, and reporting workflows is where the value lives. Our engineers handle licensing, migration, installation, and staff training from day one.",
    image: "/images/enterprise-software-suite.jpg",
    caption: "Exotronics engineers audit your chart of accounts, stock ledgers, and core licenses before cutover.",
    cta: "Explore Oracle, SAP & Xero",
    href: "/software",
  },
  {
    index: "03",
    flowBadge: "Packages + Walkthrough",
    title: "Smart Home Ecosystems",
    headline: "Control lighting, climate, and security from one quiet, reliable system.",
    body: "No tangled apps or unreliable gadgets that drop offline. We design, wire, and install integrated smart home ecosystems tailored to your floor plan, built to work automatically even when internet service drops.",
    image: "/images/smart-living-interior.jpg",
    caption: "Hardwired lighting, local NVR cameras, and zoned climate commissioned from architectural floor plans.",
    cta: "Explore Smart Living",
    href: "/smart-living",
  },
]

export function CollectionGrid() {
  const { openDrawer } = useStore()
  const [activeTab, setActiveTab] = useState<"Featured" | HardwareCategory>("Featured")

  const displayedHardware =
    activeTab === "Featured"
      ? hardwareProducts.filter((p) => p.featured).slice(0, 4)
      : hardwareProducts.filter((p) => p.category === activeTab).slice(0, 4)

  return (
    <>
      {/* 2. The 3-Pillar Grid */}
      <section className="py-20 lg:py-28 bg-background border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-3">
                Three Disciplines · One Accountable Vendor
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em]">
                Order hardware in two minutes. Scope enterprise systems with an engineer.
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              A $2,899 laptop belongs in a checkout cart. A $50,000 SAP deployment belongs in a technical review.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <article
                key={pillar.index}
                className="flex flex-col bg-card border border-border rounded-[4px] overflow-hidden"
              >
                <figure className="m-0">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted image-outline">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-5 py-2.5 bg-background border-b border-border font-mono text-[10px] leading-snug text-muted-foreground">
                    {pillar.caption}
                  </figcaption>
                </figure>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-accent font-medium">
                      {pillar.index} / {pillar.title}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-[2px] bg-secondary text-foreground">
                      {pillar.flowBadge}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium leading-[1.2] text-foreground">
                    {pillar.headline}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3 flex-1">
                    {pillar.body}
                  </p>
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors mt-6 pt-4 border-t border-border"
                  >
                    {pillar.cta}
                    <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Bestsellers (Hardware Direct E-Commerce) */}
      <section className="py-20 lg:py-28 bg-background bg-technical-grid border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-3">
                Direct E-Commerce Catalog · In Stock
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em]">
                Commercial hardware built to run all day.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(["Featured", "Laptops", "Printers", "Accessories"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`h-9 px-3.5 rounded-[2px] text-xs font-mono uppercase tracking-[0.06em] border transition-colors ${
                    activeTab === tab
                      ? "bg-foreground text-background border-foreground"
                      : "bg-card text-foreground border-border hover:border-border-strong"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayedHardware.map((product) => (
              <HardwareCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Tick <strong>Compare</strong> on up to 3 machines to inspect RAM, print speed, duty cycle, and warranty side by side.
            </p>
            <Link
              href="/hardware"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-[2px] border border-foreground text-sm font-medium hover:bg-foreground hover:text-background transition-colors btn-press shrink-0"
            >
              View All {hardwareProducts.length} Hardware Units
              <ArrowRight className="h-4 w-4 stroke-[1.5]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Enterprise Software Dark Band + Guided 3-Question Selector */}
      <section className="py-20 lg:py-28 bg-surface-dark text-surface-dark-foreground bg-technical-grid-dark border-b border-surface-dark-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-3">
                Enterprise Software · Certified Installation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.1] tracking-[-0.015em] text-white">
                Good software fails when it is poorly installed. We make sure yours pays for itself.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-surface-dark-muted leading-relaxed">
                Buying a license is the easy part. Our certified engineers handle licensing checks, multi-year data migration, configuration, and department training for Xero, SAP, and Oracle.
              </p>
              <button
                type="button"
                onClick={() => openDrawer("quotes")}
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-accent transition-colors mt-4"
              >
                Book a Software Consultation
                <ArrowRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          </div>

          {/* Individual Value Hooks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {softwareSolutions.map((sw) => (
              <Link
                key={sw.slug}
                href={`/software/${sw.slug}`}
                className="group p-6 rounded-[4px] bg-surface-dark-elevated border border-surface-dark-border hover:border-accent transition-colors flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.1em] text-surface-dark-muted mb-3">
                    <span>{sw.code}</span>
                    <span>{sw.typicalTimeline}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-white group-hover:text-accent transition-colors">
                    {sw.name}
                  </h3>
                  <p className="text-sm text-surface-dark-muted leading-relaxed mt-2">
                    {sw.hook}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.08em] text-white">
                  Scope & ROI Breakdown
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.5]" />
                </span>
              </Link>
            ))}
          </div>

          {/* 3-Question Interactive Software Selector */}
          <SoftwareSelector dark />
        </div>
      </section>
    </>
  )
}
