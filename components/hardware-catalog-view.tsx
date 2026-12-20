"use client"

import { useState, useMemo, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Search, ArrowLeftRight } from "lucide-react"
import { hardwareCategories, type HardwareCategory } from "@/lib/catalog"
import { HardwareCard } from "./hardware-card"
import { useStore } from "@/lib/cart-context"

export function HardwareCatalogView() {
  const { catalog: { hardwareProducts } } = useStore()
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category")
  const initialQuery = searchParams.get("q") ?? ""
  const { compareIds, setCompareOpen } = useStore()

  const [category, setCategory] = useState<"All" | HardwareCategory>(
    hardwareCategories.includes(initialCategory as "All" | HardwareCategory)
      ? (initialCategory as "All" | HardwareCategory)
      : "All"
  )
  const [query, setQuery] = useState(initialQuery)
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured")

  useEffect(() => {
    const paramCat = searchParams.get("category")
    if (paramCat && hardwareCategories.includes(paramCat as "All" | HardwareCategory)) {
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
        item.shortTag.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      return catOk && qOk
    })

    if (sortBy === "price-asc") return [...base].sort((a, b) => a.price - b.price)
    if (sortBy === "price-desc") return [...base].sort((a, b) => b.price - a.price)
    return base
  }, [category, query, sortBy, hardwareProducts])

  return (
    <div className="pt-[74px]">
      <section className="hero-pastel-wash py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <p className="text-xs font-medium text-muted-foreground mb-1">
            {hardwareProducts.length} Verified Hardware Products
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em]">
            Hardware Catalog
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-3 max-w-lg">
            Laptops, laser printers, 4K displays, mobile devices, and smart security — local warranty included.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-background">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-9">
            <div className="flex flex-wrap gap-2">
              {hardwareCategories.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`h-9 px-4 rounded-full text-xs font-medium transition-colors ${
                    category === tab
                      ? "bg-foreground text-white"
                      : "bg-secondary text-foreground hover:bg-border"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 sm:flex-none sm:w-56">
                <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search models..."
                  className="w-full h-9 pl-9 pr-3.5 rounded-full bg-secondary text-base sm:text-xs outline-none"
                />
              </div>
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
                className="h-9 px-4 rounded-full bg-secondary text-base sm:text-xs outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCompareOpen(true)}
                  className="inline-flex h-9 px-4 items-center gap-1.5 rounded-full bg-foreground text-white text-xs font-semibold tabular-nums"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  Compare ({compareIds.length})
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-secondary p-12 text-center">
              <p className="text-lg font-bold mb-2">No matching products</p>
              <button
                type="button"
                onClick={() => { setCategory("All"); setQuery("") }}
                className="h-9 px-5 rounded-full bg-foreground text-white text-xs font-semibold"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
              {filtered.map((product) => (
                <HardwareCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
