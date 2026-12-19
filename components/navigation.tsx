"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  User,
  ChevronDown,
  ArrowUpRight,
  Laptop,
  Printer,
  Cable,
  Database,
  Layers,
  Calculator,
  Home,
  Calendar,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useStore } from "@/lib/cart-context"
import { hardwareProducts, softwareSolutions, smartLivingKits } from "@/lib/catalog"

interface NavDropdownItem {
  label: string
  href: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}

const hardwareDropdown: NavDropdownItem[] = [
  {
    label: "High-End Laptops",
    href: "/hardware?category=Laptops",
    description: "Workstations and executive ultrabooks tested before dispatch.",
    icon: Laptop,
  },
  {
    label: "Enterprise Printers",
    href: "/hardware?category=Printers",
    description: "Commercial laser, large-format plotters, and managed print.",
    icon: Printer,
  },
  {
    label: "Accessories & Power",
    href: "/hardware?category=Accessories",
    description: "Thunderbolt 4 docks and rack-mount pure sine-wave UPS.",
    icon: Cable,
  },
]

const softwareDropdown: NavDropdownItem[] = [
  {
    label: "Oracle Solutions",
    href: "/software/oracle",
    description: "Core licensing audit, high-availability clusters, and SLA.",
    icon: Database,
  },
  {
    label: "SAP Implementation",
    href: "/software/sap",
    description: "Connect finance, warehouse stock, and branch reporting.",
    icon: Layers,
  },
  {
    label: "Xero Setup & Migration",
    href: "/software/xero",
    description: "Clean ledger migration, live bank feeds, and staff training.",
    icon: Calculator,
  },
]

const smartLivingDropdown: NavDropdownItem[] = [
  {
    label: "Automation Packages",
    href: "/smart-living",
    description: "Hardwired lighting, security NVR, and zoned climate kits.",
    icon: Home,
  },
  {
    label: "Book a Home Walkthrough",
    href: "/smart-living#walkthrough",
    description: "On-site architectural review with a systems engineer.",
    icon: Calendar,
  },
]

export function Navigation({ darkHero = false }: { darkHero?: boolean }) {
  const pathname = usePathname()
  const router = useRouter()
  const { itemCount, quotes, openDrawer } = useStore()
  const totalBadge = itemCount + quotes.length

  const [isScrolled, setIsScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const searchInputRef = useRef<HTMLInputElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpenMenu(null)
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
        setOpenMenu(null)
        setIsSearchOpen(false)
        setIsMobileOpen(false)
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onClickOutside)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onClickOutside)
    }
  }, [])

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const hw = hardwareProducts.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    )
    const sw = softwareSolutions.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        s.hook.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q)
    )
    const sl = smartLivingKits.filter(
      (k) =>
        !q ||
        k.name.toLowerCase().includes(q) ||
        k.category.toLowerCase().includes(q) ||
        k.summary.toLowerCase().includes(q)
    )
    return {
      hardware: hw.slice(0, q ? 5 : 3),
      software: sw.slice(0, 3),
      smartLiving: sl.slice(0, 2),
    }
  }, [searchQuery])

  const useLightText = darkHero && !isScrolled && !openMenu
  const headerClasses = useLightText
    ? "bg-transparent text-white border-b border-white/15"
    : "bg-background/95 backdrop-blur-md text-foreground border-b border-border"

  const renderDropdown = (key: string, items: NavDropdownItem[], viewAllHref: string, viewAllLabel: string) => (
    <AnimatePresence>
      {openMenu === key && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
          className="absolute left-0 top-full pt-2 z-50 w-[340px]"
        >
          <div
            className="bg-card text-foreground border border-border rounded-[4px] p-2"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          >
            {items.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-start gap-3 p-3 rounded-[2px] hover:bg-muted transition-[background-color] duration-150 group"
                >
                  <span className="mt-0.5 text-muted-foreground group-hover:text-accent transition-colors">
                    <Icon className="h-4 w-4 stroke-[1.5]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-foreground leading-tight">
                      {item.label}
                    </span>
                    <span className="block text-xs text-muted-foreground mt-1 leading-snug">
                      {item.description}
                    </span>
                  </span>
                </Link>
              )
            })}
            <div className="border-t border-border mt-1 pt-2 px-3 pb-1">
              <Link
                href={viewAllHref}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.08em] text-foreground hover:text-accent transition-colors"
              >
                {viewAllLabel}
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,color,border-color] duration-200 ${headerClasses}`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10"
        >
          <div className="flex h-[68px] items-center justify-between gap-4">
            {/* Left: Mobile toggle + Wordmark */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-2 -ml-2 btn-press"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 stroke-[1.5]" />
              </button>
              <Link
                href="/"
                className="flex items-baseline gap-2.5 shrink-0 group"
                aria-label="Exotronics Limited Home"
              >
                <span className="inline-block h-2 w-2 rounded-full bg-accent translate-y-[-2px]" />
                <span className="font-serif text-xl sm:text-[22px] font-medium tracking-[-0.02em] leading-none">
                  Exotronics
                </span>
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.16em] opacity-65">
                  Limited
                </span>
              </Link>
            </div>

            {/* Center: Max 5 Primary Nav Items */}
            <div className="hidden lg:flex items-center gap-7">
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu("hardware")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === "hardware" ? null : "hardware")}
                  aria-expanded={openMenu === "hardware"}
                  className={`inline-flex items-center gap-1 text-[13px] font-medium py-2 transition-colors ${
                    pathname.startsWith("/hardware") || pathname.startsWith("/shop") || pathname.startsWith("/product")
                      ? "text-accent"
                      : "hover:opacity-75"
                  }`}
                >
                  Hardware
                  <ChevronDown className="h-3.5 w-3.5 stroke-[1.5] opacity-70" />
                </button>
                {renderDropdown("hardware", hardwareDropdown, "/hardware", "View full hardware catalog")}
              </div>

              <div
                className="relative"
                onMouseEnter={() => setOpenMenu("software")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === "software" ? null : "software")}
                  aria-expanded={openMenu === "software"}
                  className={`inline-flex items-center gap-1 text-[13px] font-medium py-2 transition-colors ${
                    pathname.startsWith("/software") ? "text-accent" : "hover:opacity-75"
                  }`}
                >
                  Enterprise Software
                  <ChevronDown className="h-3.5 w-3.5 stroke-[1.5] opacity-70" />
                </button>
                {renderDropdown("software", softwareDropdown, "/software", "Compare Oracle, SAP & Xero")}
              </div>

              <div
                className="relative"
                onMouseEnter={() => setOpenMenu("smart")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === "smart" ? null : "smart")}
                  aria-expanded={openMenu === "smart"}
                  className={`inline-flex items-center gap-1 text-[13px] font-medium py-2 transition-colors ${
                    pathname.startsWith("/smart-living") ? "text-accent" : "hover:opacity-75"
                  }`}
                >
                  Smart Living
                  <ChevronDown className="h-3.5 w-3.5 stroke-[1.5] opacity-70" />
                </button>
                {renderDropdown("smart", smartLivingDropdown, "/smart-living", "Explore automation suites")}
              </div>

              <Link
                href="/solutions"
                className={`text-[13px] font-medium py-2 transition-colors whitespace-nowrap ${
                  pathname.startsWith("/solutions") ? "text-accent" : "hover:opacity-75"
                }`}
              >
                Solutions
              </Link>

              <Link
                href="/about"
                className={`text-[13px] font-medium py-2 transition-colors whitespace-nowrap ${
                  pathname.startsWith("/about") || pathname.startsWith("/heritage")
                    ? "text-accent"
                    : "hover:opacity-75"
                }`}
              >
                About
              </Link>
            </div>

            {/* Right: Utility Bar + Book a Demo CTA */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search hardware and software"
                className="p-2 rounded-[2px] hover:opacity-75 btn-press"
              >
                <Search className="h-[18px] w-[18px] stroke-[1.5]" />
              </button>

              <Link
                href="/account"
                aria-label="Account"
                className="hidden sm:inline-flex p-2 rounded-[2px] hover:opacity-75 btn-press"
              >
                <User className="h-[18px] w-[18px] stroke-[1.5]" />
              </Link>

              <button
                type="button"
                onClick={() => openDrawer(itemCount > 0 ? "cart" : quotes.length > 0 ? "quotes" : "cart")}
                aria-label={`Open cart and quote drawer (${totalBadge} items)`}
                className="relative p-2 rounded-[2px] hover:opacity-75 btn-press"
              >
                <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
                {totalBadge > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-white font-mono text-[10px] font-medium flex items-center justify-center tabular-nums">
                    {totalBadge}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => openDrawer("quotes")}
                className="hidden md:inline-flex items-center justify-center ml-2 h-9 px-4 rounded-[2px] text-[13px] font-medium whitespace-nowrap bg-accent text-white hover:bg-accent-hover btn-press"
              >
                Book a Demo
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Search Command Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-foreground/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.99 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Search Exotronics"
              className="relative w-full max-w-2xl bg-card text-foreground border border-border rounded-[4px] overflow-hidden"
              style={{ boxShadow: "var(--shadow-elevated)" }}
            >
              <div className="flex items-center gap-3 px-4 border-b border-border">
                <Search className="h-4 w-4 stroke-[1.5] text-muted-foreground shrink-0" />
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
                  className="p-1.5 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
                {searchResults.hardware.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-2 px-2">
                      Hardware (Direct Order)
                    </p>
                    <div className="space-y-1">
                      {searchResults.hardware.map((item) => (
                        <Link
                          key={item.id}
                          href={`/product/${item.id}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center justify-between gap-4 px-2 py-2.5 rounded-[2px] hover:bg-muted transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="block text-sm font-medium text-foreground truncate">
                              {item.name}
                            </span>
                            <span className="block text-xs text-muted-foreground truncate">
                              {item.shortBenefit}
                            </span>
                          </div>
                          <span className="font-mono text-xs tabular-nums text-foreground shrink-0">
                            ${item.price.toLocaleString()}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.software.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-2 px-2">
                      Enterprise Software (Custom Quote)
                    </p>
                    <div className="space-y-1">
                      {searchResults.software.map((sw) => (
                        <Link
                          key={sw.slug}
                          href={`/software/${sw.slug}`}
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center justify-between gap-4 px-2 py-2.5 rounded-[2px] hover:bg-muted transition-colors"
                        >
                          <div className="min-w-0">
                            <span className="block text-sm font-medium text-foreground">
                              {sw.name}
                            </span>
                            <span className="block text-xs text-muted-foreground truncate">
                              {sw.hook}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent shrink-0">
                            Quote
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.smartLiving.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-2 px-2">
                      Smart Living
                    </p>
                    <div className="space-y-1">
                      {searchResults.smartLiving.map((kit) => (
                        <Link
                          key={kit.id}
                          href="/smart-living"
                          onClick={() => setIsSearchOpen(false)}
                          className="flex items-center justify-between gap-4 px-2 py-2.5 rounded-[2px] hover:bg-muted transition-colors"
                        >
                          <span className="text-sm font-medium text-foreground">{kit.name}</span>
                          <span className="font-mono text-xs tabular-nums text-foreground">
                            ${kit.price.toLocaleString()}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-foreground/45 z-50 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
              className="fixed inset-y-0 left-0 w-[86vw] max-w-[340px] bg-background border-r border-border z-50 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between h-[68px] px-5 border-b border-border">
                <span className="font-serif text-xl font-medium">Exotronics</span>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-3">
                    Hardware
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <Link href="/hardware" className="text-base font-medium">All Hardware</Link>
                    <Link href="/hardware?category=Laptops" className="text-sm text-muted-foreground">High-End Laptops</Link>
                    <Link href="/hardware?category=Printers" className="text-sm text-muted-foreground">Enterprise Printers</Link>
                    <Link href="/hardware?category=Accessories" className="text-sm text-muted-foreground">Accessories & Power</Link>
                  </div>
                </div>
                <div className="border-t border-border pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-3">
                    Enterprise Software
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <Link href="/software" className="text-base font-medium">Software Overview</Link>
                    <Link href="/software/oracle" className="text-sm text-muted-foreground">Oracle Solutions</Link>
                    <Link href="/software/sap" className="text-sm text-muted-foreground">SAP Implementation</Link>
                    <Link href="/software/xero" className="text-sm text-muted-foreground">Xero Setup & Migration</Link>
                  </div>
                </div>
                <div className="border-t border-border pt-5 flex flex-col gap-3">
                  <Link href="/smart-living" className="text-base font-medium">Smart Living</Link>
                  <Link href="/solutions" className="text-base font-medium">Solutions & SLA</Link>
                  <Link href="/about" className="text-base font-medium">About Exotronics</Link>
                  <Link href="/account" className="text-sm text-muted-foreground pt-2">Account</Link>
                </div>
              </div>
              <div className="p-5 border-t border-border">
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileOpen(false)
                    openDrawer("quotes")
                  }}
                  className="w-full h-11 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover btn-press"
                >
                  Book a Demo
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
