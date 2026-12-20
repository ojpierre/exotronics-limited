"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Search, ShoppingBag, Menu, X, User, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useStore } from "@/lib/cart-context"
import { softwareSolutions } from "@/lib/catalog"

const navLinks = [
  { href: "/hardware", label: "Catalog" },
  { href: "/software", label: "Software" },
  { href: "/smart-living", label: "Smart Living" },
  { href: "/solutions", label: "SLA" },
  { href: "/about", label: "About" },
]

export function Navigation() {
  const { catalog: { hardwareProducts, smartLivingKits } } = useStore()
  const pathname = usePathname()
  const router = useRouter()
  const { itemCount, quotes, openDrawer } = useStore()
  const totalBadge = itemCount + quotes.length

  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
    setIsSearchOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isSearchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 60)
      return () => clearTimeout(t)
    }
  }, [isSearchOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false)
        setIsMobileOpen(false)
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const hw = hardwareProducts.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortTag.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    )
    const sw = softwareSolutions.filter(
      (s) => !q || s.name.toLowerCase().includes(q) || s.slug.toLowerCase().includes(q)
    )
    const sl = smartLivingKits.filter(
      (k) => !q || k.name.toLowerCase().includes(q) || k.category.toLowerCase().includes(q)
    )
    return {
      hardware: hw.slice(0, q ? 6 : 4),
      software: sw.slice(0, 3),
      smartLiving: sl.slice(0, 2),
    }
  }, [searchQuery, hardwareProducts, smartLivingKits])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto max-w-[1320px] px-4 sm:px-8"
        >
          <div className="flex h-[74px] items-center justify-between gap-4">
            {/* Left: Brand Wordmark */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-full hover:bg-black/5 btn-press"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 stroke-[1.75]" />
              </button>
              <Link
                href="/"
                className="text-base sm:text-lg font-extrabold tracking-[0.08em] uppercase text-foreground"
                aria-label="Exotronics Home"
              >
                Exotronics
              </Link>
            </div>

            {/* Center: Soft Pill Navigation */}
            <div className="hidden lg:flex items-center gap-1 bg-white/85 backdrop-blur-md border border-black/[0.04] rounded-full px-1.5 py-1.5 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.08)]">
              {navLinks.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href)) ||
                  (link.href === "/hardware" && (pathname.startsWith("/shop") || pathname.startsWith("/product")))
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap ${
                      active
                        ? "bg-foreground text-white"
                        : "text-foreground/75 hover:text-foreground hover:bg-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>

            {/* Right: Search Pill + Account + Bag + Book Demo */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search hardware and software"
                className="hidden sm:inline-flex items-center gap-2 h-9 px-3.5 rounded-full bg-white/85 border border-black/[0.06] text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>Search</span>
                <Search className="h-3.5 w-3.5 stroke-[1.75]" />
              </button>

              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
                className="sm:hidden p-2 rounded-full hover:bg-black/5 btn-press"
              >
                <Search className="h-[18px] w-[18px] stroke-[1.75]" />
              </button>

              <Link
                href="/account"
                aria-label="Account"
                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/85 border border-black/[0.06] text-foreground hover:bg-secondary transition-colors"
              >
                <User className="h-4 w-4 stroke-[1.75]" />
              </Link>

              <button
                type="button"
                onClick={() => openDrawer(itemCount > 0 ? "cart" : quotes.length > 0 ? "quotes" : "cart")}
                aria-label={`Open bag (${totalBadge} items)`}
                className="relative h-9 w-9 inline-flex items-center justify-center rounded-full bg-white/85 border border-black/[0.06] text-foreground hover:bg-secondary transition-colors btn-press"
              >
                <ShoppingBag className="h-4 w-4 stroke-[1.75]" />
                {totalBadge > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-foreground text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {totalBadge}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => openDrawer("quotes")}
                className="hidden md:inline-flex h-9 px-4 items-center rounded-full bg-foreground text-white text-[13px] font-medium hover:bg-accent-hover btn-press whitespace-nowrap"
              >
                Book Demo
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-black/30 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Search Exotronics"
              className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-[0_24px_60px_-16px_rgba(0,0,0,0.2)] border border-border"
            >
              <div className="flex items-center gap-3 px-5 border-b border-border">
                <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchQuery.trim()) {
                      router.push(`/hardware?q=${encodeURIComponent(searchQuery.trim())}`)
                      setIsSearchOpen(false)
                    }
                  }}
                  placeholder="Search laptops, printers, Oracle, SAP, Xero..."
                  className="w-full h-14 bg-transparent text-base sm:text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1.5 rounded-full hover:bg-secondary text-muted-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
                {searchResults.hardware.length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground px-3 mb-1.5">
                      Hardware
                    </p>
                    {searchResults.hardware.map((item) => (
                      <Link
                        key={item.id}
                        href={`/product/${item.id}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl hover:bg-secondary transition-colors"
                      >
                        <div className="min-w-0">
                          <span className="block text-sm font-medium text-foreground truncate">{item.name}</span>
                          <span className="block text-xs text-muted-foreground">{item.shortTag}</span>
                        </div>
                        <span className="text-sm font-semibold tabular-nums shrink-0">${item.price.toLocaleString()}</span>
                      </Link>
                    ))}
                  </div>
                )}
                {searchResults.software.length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground px-3 mb-1.5">
                      Enterprise Software
                    </p>
                    {searchResults.software.map((sw) => (
                      <Link
                        key={sw.slug}
                        href={`/software/${sw.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl hover:bg-secondary transition-colors"
                      >
                        <span className="text-sm font-medium">{sw.name}</span>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/30 z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
              className="fixed inset-y-0 left-0 w-[82vw] max-w-[320px] bg-white z-50 flex flex-col p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-base font-extrabold tracking-[0.08em] uppercase">Exotronics</span>
                <button type="button" onClick={() => setIsMobileOpen(false)} aria-label="Close menu" className="p-2 -mr-2 rounded-full hover:bg-secondary">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 rounded-2xl text-base font-medium hover:bg-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link href="/account" className="px-4 py-3 rounded-2xl text-sm text-muted-foreground hover:bg-secondary mt-2">
                  Account
                </Link>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsMobileOpen(false)
                  openDrawer("quotes")
                }}
                className="w-full h-11 rounded-full bg-foreground text-white text-sm font-medium btn-press"
              >
                Book Demo
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
