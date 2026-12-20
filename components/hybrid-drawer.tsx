"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { X, Minus, Plus, Trash2, Wrench, CheckCircle2, ArrowRight } from "lucide-react"
import { useStore, getItemKey, type QuoteBrief } from "@/lib/cart-context"
import { toast } from "sonner"

export function HybridDrawer() {
  const {
    items,
    increment,
    decrement,
    removeItem,
    toggleInstallation,
    hardwareSubtotal,
    installationTotal,
    total,
    itemCount,
    quotes,
    removeQuoteBrief,
    clearQuotes,
    isDrawerOpen,
    drawerTab,
    openDrawer,
    closeDrawer,
  } = useStore()

  const [fullName, setFullName] = useState("")
  const [workEmail, setWorkEmail] = useState("")
  const [serviceType, setServiceType] = useState<QuoteBrief["serviceType"]>("Xero Setup & Migration")
  const [notes, setNotes] = useState("")
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)

  const [sending, setSending] = useState(false)
  const [key, setKey] = useState("")
  const currency = "$"
  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!workEmail.trim() || !fullName.trim()) {
      toast.error("Please enter your name and email.")
      return
    }
    if (sending) return
    setSending(true)
    const requestKey = key || crypto.randomUUID()
    setKey(requestKey)
    const briefs = quotes.length ? quotes.map(q => ({
      ...q, notes: [q.notes, notes.trim()].filter(Boolean).join("\n"),
    })) : [{ serviceType, title: serviceType + " consultation", notes }]
    try {
      const res = await fetch("/api/quotes", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: requestKey, name: fullName, email: workEmail, briefs }),
      })
      const data = await res.json()
      if (!res.ok) return toast.error(data.error)
      setSubmittedRef(data.ids.join(", "))
      setKey("")
      clearQuotes()
      setNotes("")
    } catch {
      toast.error("Could not confirm your request. Please try again.")
    } finally {
      setSending(false)
    }
  }

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/30 backdrop-blur-xs z-50"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Bag and quote requests"
            className="fixed right-0 top-0 bottom-0 w-full max-w-[440px] bg-white z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <h2 className="text-lg font-bold tracking-[-0.02em]">Your Bag & Quotes</h2>
              <button type="button" onClick={closeDrawer} aria-label="Close drawer" className="p-2 -mr-2 rounded-full hover:bg-secondary">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Pill Switcher */}
            <div className="px-6 py-3">
              <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-secondary">
                <button
                  type="button"
                  onClick={() => { setSubmittedRef(null); openDrawer("cart") }}
                  className={`py-2 rounded-full text-xs font-semibold transition-colors tabular-nums ${
                    drawerTab === "cart" ? "bg-white text-foreground shadow-xs" : "text-muted-foreground"
                  }`}
                >
                  Hardware ({itemCount})
                </button>
                <button
                  type="button"
                  onClick={() => { setSubmittedRef(null); openDrawer("quotes") }}
                  className={`py-2 rounded-full text-xs font-semibold transition-colors tabular-nums ${
                    drawerTab === "quotes" ? "bg-white text-foreground shadow-xs" : "text-muted-foreground"
                  }`}
                >
                  Quotes ({quotes.length})
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-3">
              {drawerTab === "cart" ? (
                items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center h-full py-12">
                    <p className="text-lg font-bold mb-1.5">Your bag is empty</p>
                    <p className="text-sm text-muted-foreground max-w-xs mb-6">
                      Add laptops, printers, or smart kits. Software quotes stay saved in the Quotes tab.
                    </p>
                    <Link
                      href="/hardware"
                      onClick={closeDrawer}
                      className="inline-flex h-10 px-5 items-center gap-2 rounded-full bg-foreground text-white text-xs font-semibold btn-press"
                    >
                      Browse catalog
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => {
                      const key = getItemKey(item)
                      return (
                        <div key={key} className="p-3.5 rounded-2xl bg-secondary/55 border border-border">
                          <div className="flex gap-3.5">
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0 image-outline">
                              <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h3 className="text-sm font-semibold truncate">{item.name}</h3>
                                  <p className="text-xs text-muted-foreground truncate">
                                    {[item.selectedConfig, item.selectedFinish].filter(Boolean).join(" · ")}
                                  </p>
                                </div>
                                <button type="button" onClick={() => removeItem(key)} aria-label="Remove item" className="p-1 text-muted-foreground hover:text-destructive">
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <div className="flex items-center justify-between mt-3">
                                <div className="inline-flex items-center bg-white rounded-full border border-border px-1">
                                  <button type="button" onClick={() => decrement(key)} aria-label="Decrease" className="p-1.5"><Minus className="h-3 w-3" /></button>
                                  <span className="px-2 text-xs font-semibold tabular-nums">{item.quantity}</span>
                                  <button type="button" onClick={() => increment(key)} aria-label="Increase" className="p-1.5"><Plus className="h-3 w-3" /></button>
                                </div>
                                <span className="text-sm font-bold tabular-nums">{currency}{(item.price * item.quantity).toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                          {item.installationFee ? (
                            <label className="mt-3 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white text-xs cursor-pointer">
                              <span className="inline-flex items-center gap-2">
                                <input type="checkbox" checked={!!item.includeInstallation} onChange={() => toggleInstallation(key)} className="accent-[#141416]" />
                                <Wrench className="h-3.5 w-3.5 text-muted-foreground" />
                                Add on-site setup
                              </span>
                              <span className="font-semibold tabular-nums">+{currency}{(item.installationFee * item.quantity).toLocaleString()}</span>
                            </label>
                          ) : null}
                        </div>
                      )
                    })}
                  </div>
                )
              ) : submittedRef ? (
                <div className="py-10 text-center space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-pastel-sage text-foreground">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">Request {submittedRef} logged</h3>
                  <p className="text-sm text-muted-foreground">
                    An engineer will reply to <strong>{workEmail}</strong> within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setSubmittedRef(null); closeDrawer() }}
                    className="h-10 px-6 rounded-full bg-foreground text-white text-xs font-semibold"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-4 py-2">
                  {quotes.length > 0 && (
                    <div className="space-y-2">
                      {quotes.map((q) => (
                        <div key={q.id} className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-pastel-sky/60">
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold text-foreground/65">{q.serviceType}</p>
                            <p className="text-sm font-semibold">{q.title}</p>
                          </div>
                          <button type="button" onClick={() => removeQuoteBrief(q.id)} aria-label="Remove brief" className="p-1 text-foreground/60 hover:text-foreground">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <form id="hybrid-quote-form" onSubmit={handleQuoteSubmit} className="space-y-3.5">
                    {!quotes.length && <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as QuoteBrief["serviceType"])}
                      className="w-full h-11 px-4 rounded-2xl bg-secondary border border-border text-base sm:text-sm outline-none"
                    >
                      <option value="Xero Setup & Migration">Xero Setup & Migration</option>
                      <option value="SAP Implementation">SAP Implementation</option>
                      <option value="Oracle Solutions">Oracle Solutions</option>
                      <option value="Smart Home Walkthrough">Smart Home Walkthrough</option>
                      <option value="Custom Infrastructure">Bulk Hardware / Fleet Quote</option>
                    </select>}
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className="w-full h-11 px-4 rounded-2xl bg-secondary border border-border text-base sm:text-sm outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="Work email"
                      className="w-full h-11 px-4 rounded-2xl bg-secondary border border-border text-base sm:text-sm outline-none"
                    />
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Team size, software, or project details..."
                      className="w-full p-4 rounded-2xl bg-secondary border border-border text-base sm:text-sm outline-none resize-none"
                    />
                  </form>
                </div>
              )}
            </div>

            {drawerTab === "cart" && items.length > 0 && (
              <div className="p-6 border-t border-border space-y-3.5">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{currency}{hardwareSubtotal.toLocaleString()}</span>
                  </div>
                  {installationTotal > 0 && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>On-site setup</span>
                      <span className="tabular-nums">{currency}{installationTotal.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="tabular-nums">{currency}{total.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground pt-1">Paid in KES by M-Pesa. You will see the shilling total and delivery fee at checkout.</p>
                </div>
                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="w-full h-12 rounded-full bg-foreground text-white text-sm font-semibold hover:bg-accent-hover flex items-center justify-center gap-2 btn-press"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}

            {drawerTab === "quotes" && !submittedRef && (
              <div className="p-6 border-t border-border space-y-2">
                <button
                  type="submit"
                  disabled={sending} form="hybrid-quote-form"
                  className="w-full h-12 rounded-full bg-foreground text-white text-sm font-semibold hover:bg-accent-hover btn-press"
                >
                  Get Quote Within 24 Hours
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Direct from a technical specialist. No sales spam.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
