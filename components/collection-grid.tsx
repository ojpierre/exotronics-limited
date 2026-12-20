"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { hardwareCategories, type HardwareCategory } from "@/lib/catalog"
import { HardwareCard } from "./hardware-card"
import { useStore } from "@/lib/cart-context"

const featuredCategories = [
  {
    title: "Laptops",
    subtitle: "Pro & Ultrabooks",
    image: "/images/prod-laptop-thinkpad.jpg",
    bg: "#efeae4",
    href: "/hardware?category=Laptops",
  },
  {
    title: "Printers",
    subtitle: "Laser & Plotters",
    image: "/images/prod-printer-office.jpg",
    bg: "#e4edf7",
    href: "/hardware?category=Printers",
  },
  {
    title: "Displays & Audio",
    subtitle: "4K & Noise Cancel",
    image: "/images/prod-studio-monitor.png",
    bg: "#efe4f4",
    href: "/hardware?category=Displays+%26+Tablets",
  },
  {
    title: "Smart Living",
    subtitle: "Locks & Automation",
    image: "/images/prod-smart-hub.jpg",
    bg: "#e4efe6",
    href: "/smart-living",
  },
]

export function CollectionGrid() {
  const { catalog: { hardwareProducts } } = useStore()
  const { openDrawer } = useStore()
  const [activeCategory, setActiveCategory] = useState<"All" | HardwareCategory>("All")
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    if (activeCategory === "All") return hardwareProducts
    return hardwareProducts.filter((p) => p.category === activeCategory)
  }, [activeCategory, hardwareProducts])

  const pageSize = 8
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice(page * pageSize, page * pageSize + pageSize)

  const handleTab = (tab: "All" | HardwareCategory) => {
    setActiveCategory(tab)
    setPage(0)
  }

  return (
    <>
      {/* 1. Featured Categories (4 Pastel Rounded Cards) */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Categories</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-foreground">
                Featured categories
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xs sm:text-right">
              Vetted commercial hardware with local warranty and fast swap support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredCategories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                style={{ backgroundColor: cat.bg }}
                className="group rounded-[24px] p-4 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] w-full rounded-[18px] overflow-hidden bg-white/60">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-end justify-between gap-3 px-1 pb-1">
                  <div>
                    <h3 className="text-lg font-bold text-foreground leading-tight">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-foreground/65 mt-0.5">{cat.subtitle}</p>
                  </div>
                  <span className="h-9 w-9 rounded-full bg-white flex items-center justify-center shadow-xs shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4 stroke-[1.75] text-foreground" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Dual-Tone Pastel Promo Banners */}
      <section className="pb-16 lg:pb-20 bg-background">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Banner 1: Hardware Fleet */}
          <div className="banner-blush-lilac rounded-[26px] p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center overflow-hidden">
            <div className="sm:col-span-7 space-y-3">
              <p className="text-xs font-medium text-foreground/65">Business Teams</p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-tight">
                Save 12% on 5+
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                Pre-imaged laptops with 3-year local swap warranty.
              </p>
              <div className="pt-2">
                <Link
                  href="/hardware?category=Laptops"
                  className="inline-flex h-10 px-5 items-center rounded-full bg-foreground text-white text-xs font-semibold hover:bg-accent-hover btn-press"
                >
                  Shop laptops
                </Link>
              </div>
            </div>
            <div className="sm:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="/images/prod-macbook-pro.png"
                  alt="MacBook Pro fleet bundle"
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Banner 2: Enterprise Software */}
          <div className="banner-ice-peach rounded-[26px] p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center overflow-hidden">
            <div className="sm:col-span-7 space-y-3">
              <p className="text-xs font-medium text-foreground/65">Oracle · SAP · Xero</p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] leading-tight">
                Free setup audit
              </h3>
              <p className="text-sm text-foreground/70 leading-relaxed">
                We migrate books, stock, and licenses in weeks.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openDrawer("quotes")}
                  className="inline-flex h-10 px-5 items-center rounded-full bg-foreground text-white text-xs font-semibold hover:bg-accent-hover btn-press"
                >
                  Get free audit
                </button>
              </div>
            </div>
            <div className="sm:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="/images/enterprise-software-suite.jpg"
                  alt="Exotronics software implementation session"
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bestsellers of the Season (16 real products, clean airy grid) */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">
                {hardwareProducts.length} Products
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-foreground">
                Bestsellers of the season
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                aria-label="Previous products"
                className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-foreground disabled:opacity-35 hover:bg-border transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                aria-label="Next products"
                className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-foreground disabled:opacity-35 hover:bg-border transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {hardwareCategories.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTab(tab)}
                className={`h-9 px-4 rounded-full text-xs font-medium transition-colors ${
                  activeCategory === tab
                    ? "bg-foreground text-white"
                    : "bg-secondary text-foreground hover:bg-border"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-9">
            {visible.map((product) => (
              <HardwareCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/hardware"
              className="inline-flex h-11 px-7 items-center gap-2 rounded-full border border-border bg-white text-sm font-medium hover:bg-secondary transition-colors"
            >
              View all {hardwareProducts.length} products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
