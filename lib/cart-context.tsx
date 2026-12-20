"use client"

import React, { createContext, useContext, useState, useEffect, useCallback } from "react"

type Catalog = Awaited<ReturnType<typeof import("./shop-catalog").readCatalog>>

export interface CartItem {
  /** Whole-shilling amounts charged at checkout; prices shown to shoppers stay in USD. */
  priceKes?: number
  installationKes?: number
  id: string
  sku?: string
  name: string
  price: number
  image: string
  category: string
  selectedConfig?: string
  selectedFinish?: string
  includeInstallation?: boolean
  installationFee?: number
  deliveryWindow?: string
  warranty?: string
  quantity: number
  // Kept optional for backwards-compatibility with legacy components
  selectedStorage?: string
  selectedColor?: string
}

export interface QuoteBrief {
  id: string
  serviceType: "Oracle Solutions" | "SAP Implementation" | "Xero Setup & Migration" | "Smart Home Walkthrough" | "Custom Infrastructure"
  title: string
  companySize?: string
  bottleneck?: string
  notes?: string
  source: string
  createdAt: string
}

interface StoreContextValue {
  catalog: Catalog
  // Hardware Cart
  items: CartItem[]
  addItem: (item: Omit<CartItem, "quantity">) => void
  removeItem: (keyOrId: string) => void
  increment: (keyOrId: string) => void
  decrement: (keyOrId: string) => void
  toggleInstallation: (keyOrId: string) => void
  clearCart: () => void
  hardwareSubtotal: number
  installationTotal: number
  total: number
  itemCount: number

  // Consultative Quote Queue (Hybrid Cart Logic)
  quotes: QuoteBrief[]
  addQuoteBrief: (brief: Omit<QuoteBrief, "id" | "createdAt">) => void
  removeQuoteBrief: (id: string) => void
  clearQuotes: () => void

  // Smart Side-by-Side Comparison Tool
  compareIds: string[]
  toggleCompare: (id: string) => void
  clearCompare: () => void
  isCompareOpen: boolean
  setCompareOpen: (open: boolean) => void

  // Hybrid Drawer Control
  isDrawerOpen: boolean
  drawerTab: "cart" | "quotes"
  openDrawer: (tab?: "cart" | "quotes") => void
  closeDrawer: () => void
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined)

function getItemKey(item: Pick<CartItem, "id" | "selectedConfig" | "selectedFinish" | "selectedStorage" | "selectedColor">) {
  return `${item.id}::${item.selectedConfig ?? item.selectedStorage ?? ""}::${item.selectedFinish ?? item.selectedColor ?? ""}`
}

const STORAGE_KEY = "exotronics-store-v1"

export function StoreProvider({ children, catalog }: { children: React.ReactNode; catalog: Catalog }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [quotes, setQuotes] = useState<QuoteBrief[]>([])
  const [compareIds, setCompareIds] = useState<string[]>([])
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [drawerTab, setDrawerTab] = useState<"cart" | "quotes">("cart")
  const [isCompareOpen, setCompareOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        // Refresh saved bags against the current catalog so a rate or price change is shown before payment.
        const products = [...catalog.hardwareProducts, ...catalog.smartLivingKits]
        const live = products.some(p => p.priceKes !== undefined)
        if (Array.isArray(parsed.items)) setItems(parsed.items.flatMap((item: CartItem) => {
          const p = products.find(p => p.id === item.id)
          if (!p || live !== (item.priceKes !== undefined)) return []
          return [{ ...item, price: p.price, priceKes: p.priceKes,
            installationFee: p.installationFee, installationKes: p.installationKes }]
        }))
        if (Array.isArray(parsed.quotes)) setQuotes(parsed.quotes)
        if (Array.isArray(parsed.compareIds)) setCompareIds(parsed.compareIds)
      }
    } catch {
      // Ignore storage errors gracefully
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, quotes, compareIds }))
    } catch {
      // Ignore storage quota errors
    }
  }, [items, quotes, compareIds, hydrated])

  const openDrawer = useCallback((tab?: "cart" | "quotes") => {
    if (tab) setDrawerTab(tab)
    setIsDrawerOpen(true)
  }, [])

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false)
  }, [])

  const addItem = useCallback((payload: Omit<CartItem, "quantity">) => {
    const key = getItemKey(payload)
    setItems((prev) => {
      const existing = prev.find((item) => getItemKey(item) === key)
      if (existing) {
        return prev.map((item) =>
          getItemKey(item) === key
            ? {
                ...item,
                quantity: item.quantity + 1,
                includeInstallation: payload.includeInstallation ?? item.includeInstallation,
              }
            : item
        )
      }
      return [...prev, { ...payload, quantity: 1 }]
    })
  }, [])

  const removeItem = useCallback((keyOrId: string) => {
    setItems((prev) =>
      prev.filter((item) => getItemKey(item) !== keyOrId && item.id !== keyOrId)
    )
  }, [])

  const increment = useCallback((keyOrId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        getItemKey(item) === keyOrId || item.id === keyOrId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }, [])

  const decrement = useCallback((keyOrId: string) => {
    setItems((prev) =>
      prev
        .map((item) =>
          getItemKey(item) === keyOrId || item.id === keyOrId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const toggleInstallation = useCallback((keyOrId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        getItemKey(item) === keyOrId || item.id === keyOrId
          ? { ...item, includeInstallation: !item.includeInstallation }
          : item
      )
    )
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const addQuoteBrief = useCallback((brief: Omit<QuoteBrief, "id" | "createdAt">) => {
    const entry: QuoteBrief = {
      ...brief,
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    }
    setQuotes((prev) => {
      const exists = prev.find((q) => q.serviceType === brief.serviceType && q.title === brief.title)
      if (exists) {
        return prev.map((q) => (q.id === exists.id ? { ...entry, id: exists.id } : q))
      }
      return [entry, ...prev]
    })
  }, [])

  const removeQuoteBrief = useCallback((id: string) => {
    setQuotes((prev) => prev.filter((q) => q.id !== id))
  }, [])

  const clearQuotes = useCallback(() => setQuotes([]), [])

  const toggleCompare = useCallback((id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id)
      if (prev.length >= 3) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }, [])

  const clearCompare = useCallback(() => {
    setCompareIds([])
    setCompareOpen(false)
  }, [])

  const hardwareSubtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const installationTotal = items.reduce(
    (acc, item) =>
      acc + (item.includeInstallation && item.installationFee ? item.installationFee * item.quantity : 0),
    0
  )
  const total = hardwareSubtotal + installationTotal
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <StoreContext.Provider
      value={{
        catalog,
        items,
        addItem,
        removeItem,
        increment,
        decrement,
        toggleInstallation,
        clearCart,
        hardwareSubtotal,
        installationTotal,
        total,
        itemCount,
        quotes,
        addQuoteBrief,
        removeQuoteBrief,
        clearQuotes,
        compareIds,
        toggleCompare,
        clearCompare,
        isCompareOpen,
        setCompareOpen,
        isDrawerOpen,
        drawerTab,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error("useStore must be used within StoreProvider")
  return ctx
}

// Compatibility exports mimicking original andalusia-store hooks
export const CartProvider = StoreProvider
export const useCart = useStore
export { getItemKey }
