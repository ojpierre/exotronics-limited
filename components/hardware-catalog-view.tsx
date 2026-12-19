"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Search, ArrowLeftRight } from "lucide-react"
import { hardwareProducts, type HardwareCategory } from "@/lib/catalog"
import { HardwareCard } from "./hardware-card"
import { useStore } from "@/lib/cart-context"

const filterTabs: Array<"All" | HardwareCategory> = [
  "All",
  "Laptops",
  "Printers",
  "Accessories",
]

export function HardwareCatalogView() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category")
  const initialQuery = searchParams.get("q") ?? ""
  const { compareIds, setCompareOpen } = useStore()

  const [category, setCategory] = useState<"All" | HardwareCategory>(
    filterTabs.includes(initialCategory as "All" | HardwareCategory)
      ? (initialCategory as "All" | HardwareCategory)
      : "All"
  )
  const [query, setQuery] = useState(initialQuery)
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured")

  useEffect(() => {
    const paramCat = searchParams.get("category")
    if (paramCat && filterTabs.includes(paramCat as "All" | HardwareCategory)) {
      setCategory(paramCat as "All" | HardwareCategory)
    }
    const paramQ = searchParams.get("q")
    if (paramQ !== null) setQuery(paramQ)
  }, [searchParams])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const base = hardwareProducts.filter((item) => {
      const catOk = category === "All" || item.category === category
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      return catOk && qOk
    })

    if (sortBy === "price-asc") return [...base].sort((a, b) => a.price - b.price)
    if (sortBy === "price-desc") return [...base].sort((a, b) => b.price - a.price)
    return base
  }, [category, query, sortBy])

  return (
    <div className="pt-[68px]">
      {/* Editorial Header */}
      <section className="bg-secondary bg-technical-grid border-b border-border py-14 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-3">
              Direct E-Commerce Hardware · Local Warranty
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.08] tracking-[-0.02em]">
              Stop paying for downtime caused by cheap hardware.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed mt-5 max-w-[60ch]">
              Every machine listed below is tested in our workshop before dispatch, backed by local replacement terms, and ships with optional on-site setup priced transparently before checkout.
            </p>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <section className="border-b border-border bg-card sticky top-[68px] z-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const count =
                tab === "All"
                  ? hardwareProducts.length
                  : hardwareProducts.filter((p) => p.category === tab).length
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`h-9 px-3.5 rounded-[2px] text-xs font-mono uppercase tracking-[0.06em] border transition-colors tabular-nums ${
                    category === tab
                      ? "bg-foreground text-background border-foreground"
                      : "bg-background text-foreground border-border hover:border-border-strong"
                  }`}
                >
                  {tab} ({count})
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-none sm:w-64">
              <Search className="h-3.5 w-3.5 stroke-[1.5] text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by model, SKU, or spec..."
                className="w-full h-9 pl-9 pr-3 rounded-[2px] bg-background border border-border text-base sm:text-xs outline-none focus:border-accent"
              />
            </div>

            <select
              aria-label="Sort hardware"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
              className="h-9 px-3 rounded-[2px] bg-background border border-border text-base sm:text-xs outline-none focus:border-accent"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            {compareIds.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-[2px] bg-accent text-white text-xs font-medium btn-press tabular-nums"
              >
                <ArrowLeftRight className="h-3.5 w-3.5 stroke-[1.5]" />
                Compare ({compareIds.length})
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-12 lg:py-16 bg-background">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          {filtered.length === 0 ? (
            <div className="border border-border rounded-[4px] bg-card p-12 text-center">
              <p className="font-serif text-2xl mb-2">No machines match that filter.</p>
              <p className="text-sm text-muted-foreground mb-5">
                Try clearing the search term or switching back to All hardware.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All")
                  setQuery("")
                }}
                className="h-9 px-4 rounded-[2px] bg-foreground text-background text-xs font-mono uppercase tracking-[0.08em]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <HardwareCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Side-note for volume / procurement orders */}
          <div className="mt-14 p-6 sm:p-8 rounded-[4px] bg-secondary border border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                Fleet & Multi-Branch Procurement
              </p>
              <h2 className="font-serif text-2xl mt-1">
                Ordering 5 or more laptops or commercial printers?
              </h2>
              <p className="text-sm text-muted-foreground mt-1.5 max-w-xl">
                We prepare standardized company images, volume pricing, and staged branch deliveries under one purchase order.
              </p>
            </div>
            <a
              href="/solutions"
              className="inline-flex items-center justify-center h-10 px-5 rounded-[2px] border border-foreground text-sm font-medium hover:bg-foreground hover:text-background transition-colors shrink-0"
            >
              See Fleet SLA Terms
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
