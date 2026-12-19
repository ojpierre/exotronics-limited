"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { X, Minus, Plus, Trash2, Wrench, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react"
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
    addQuoteBrief,
    removeQuoteBrief,
    clearQuotes,
    isDrawerOpen,
    drawerTab,
    openDrawer,
    closeDrawer,
  } = useStore()

  const [fullName, setFullName] = useState("")
  const [workEmail, setWorkEmail] = useState("")
  const [company, setCompany] = useState("")
  const [serviceType, setServiceType] = useState<QuoteBrief["serviceType"]>("Xero Setup & Migration")
  const [notes, setNotes] = useState("")
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!workEmail.trim() || !fullName.trim()) {
      toast.error("Please enter your name and email address.")
      return
    }
    const refId = `EXO-${Math.floor(100000 + Math.random() * 900000)}`
    setSubmittedRef(refId)
    if (quotes.length === 0) {
      addQuoteBrief({
        serviceType,
        title: `${serviceType} Consultation`,
        notes: notes.trim() || undefined,
        source: "Quote Drawer",
      })
    }
    toast.success("Quote request received. An engineer will respond within 24 hours.")
    setNotes("")
  }

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-foreground/45 backdrop-blur-[2px] z-50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Hardware bag and project quotes"
            className="fixed right-0 top-0 bottom-0 w-full max-w-[460px] bg-card text-foreground border-l border-border z-50 flex flex-col"
            style={{ boxShadow: "var(--shadow-drawer)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <div>
                <h2 className="font-serif text-xl font-medium leading-tight">
                  Your Exotronics Order
                </h2>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mt-0.5">
                  Hardware & Consultation Unified
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close drawer"
                className="p-2 -mr-2 text-muted-foreground hover:text-foreground btn-press"
              >
                <X className="h-5 w-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Hybrid Tabs */}
            <div className="grid grid-cols-2 border-b border-border bg-background/60">
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null)
                  openDrawer("cart")
                }}
                className={`py-3 text-[13px] font-medium border-b-2 transition-colors tabular-nums ${
                  drawerTab === "cart"
                    ? "border-accent text-foreground bg-card"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Hardware Bag ({itemCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null)
                  openDrawer("quotes")
                }}
                className={`py-3 text-[13px] font-medium border-b-2 transition-colors tabular-nums ${
                  drawerTab === "quotes"
                    ? "border-accent text-foreground bg-card"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Project Quotes ({quotes.length})
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {drawerTab === "cart" ? (
                items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center h-full py-12">
                    <p className="font-serif text-xl mb-2">Your hardware bag is empty.</p>
                    <p className="text-sm text-muted-foreground max-w-xs mb-6 leading-relaxed">
                      Add commercial laptops, enterprise printers, or smart living packages. Any software quotes you queue stay saved alongside this bag.
                    </p>
                    <Link
                      href="/hardware"
                      onClick={closeDrawer}
                      className="inline-flex items-center gap-2 h-10 px-5 rounded-[2px] bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 btn-press"
                    >
                      Browse Hardware
                      <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {items.map((item) => {
                      const key = getItemKey(item)
                      return (
                        <div key={key} className="pb-5 border-b border-border last:border-b-0">
                          <div className="flex gap-4">
                            <div className="relative w-20 h-20 rounded-[2px] overflow-hidden bg-muted shrink-0 image-outline">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="80px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h3 className="text-sm font-medium text-foreground leading-snug">
                                    {item.name}
                                  </h3>
                                  {(item.selectedConfig || item.selectedFinish) && (
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                      {[item.selectedConfig, item.selectedFinish].filter(Boolean).join(" · ")}
                                    </p>
                                  )}
                                  {item.deliveryWindow && (
                                    <p className="font-mono text-[11px] text-muted-foreground mt-1">
                                      Est. delivery: {item.deliveryWindow}
                                    </p>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeItem(key)}
                                  aria-label={`Remove ${item.name}`}
                                  className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                                >
                                  <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                                </button>
                              </div>

                              <div className="flex items-center justify-between mt-3">
                                <div className="inline-flex items-center border border-border rounded-[2px]">
                                  <button
                                    type="button"
                                    onClick={() => decrement(key)}
                                    aria-label="Decrease quantity"
                                    className="px-2 py-1 hover:bg-muted transition-colors"
                                  >
                                    <Minus className="h-3 w-3 stroke-[1.5]" />
                                  </button>
                                  <span className="px-2.5 text-xs font-mono tabular-nums">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => increment(key)}
                                    aria-label="Increase quantity"
                                    className="px-2 py-1 hover:bg-muted transition-colors"
                                  >
                                    <Plus className="h-3 w-3 stroke-[1.5]" />
                                  </button>
                                </div>
                                <span className="font-mono text-sm font-medium tabular-nums">
                                  ${(item.price * item.quantity).toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>

                          {item.installationFee ? (
                            <label className="mt-3 flex items-center justify-between gap-3 px-3 py-2 rounded-[2px] bg-background border border-border cursor-pointer hover:border-border-strong transition-colors">
                              <span className="flex items-center gap-2 text-xs text-foreground">
                                <input
                                  type="checkbox"
                                  checked={!!item.includeInstallation}
                                  onChange={() => toggleInstallation(key)}
                                  className="accent-[#c84b1c] h-3.5 w-3.5"
                                />
                                <Wrench className="h-3.5 w-3.5 stroke-[1.5] text-muted-foreground" />
                                Add on-site setup & testing
                              </span>
                              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                                +${(item.installationFee * item.quantity).toLocaleString()}
                              </span>
                            </label>
                          ) : null}
                        </div>
                      )
                    })}

                    {quotes.length > 0 && (
                      <div className="p-3.5 rounded-[2px] bg-secondary border border-border">
                        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                          Also queued in your brief
                        </p>
                        <p className="text-sm font-medium mt-1">
                          {quotes.length} consultation {quotes.length === 1 ? "request" : "requests"} saved ({quotes[0].serviceType})
                        </p>
                        <button
                          type="button"
                          onClick={() => openDrawer("quotes")}
                          className="text-xs font-medium text-accent hover:underline mt-1.5"
                        >
                          Review quote requests
                        </button>
                      </div>
                    )}
                  </div>
                )
              ) : submittedRef ? (
                <div className="py-10 space-y-5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <CheckCircle2 className="h-5 w-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      Reference {submittedRef}
                    </p>
                    <h3 className="font-serif text-2xl mt-1">
                      Brief logged with an Exotronics engineer.
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      We received your request for <strong>{fullName}</strong> ({workEmail}). You will receive a written scope and custom quote within 24 business hours.
                    </p>
                  </div>
                  {itemCount > 0 && (
                    <div className="p-4 rounded-[2px] bg-background border border-border">
                      <p className="text-sm font-medium">
                        Your hardware bag still holds {itemCount} {itemCount === 1 ? "item" : "items"}.
                      </p>
                      <button
                        type="button"
                        onClick={() => openDrawer("cart")}
                        className="mt-2 text-xs font-mono uppercase tracking-[0.08em] text-accent hover:underline"
                      >
                        Return to Hardware Bag
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      clearQuotes()
                      setSubmittedRef(null)
                      closeDrawer()
                    }}
                    className="h-10 px-5 rounded-[2px] border border-border text-sm font-medium hover:bg-muted btn-press"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {quotes.length > 0 && (
                    <div className="space-y-2.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                        Queued Consultation Items
                      </p>
                      {quotes.map((q) => (
                        <div
                          key={q.id}
                          className="flex items-start justify-between gap-3 p-3.5 rounded-[2px] bg-background border border-border"
                        >
                          <div className="min-w-0">
                            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                              {q.serviceType}
                            </span>
                            <p className="text-sm font-medium text-foreground mt-0.5">{q.title}</p>
                            {(q.companySize || q.bottleneck) && (
                              <p className="text-xs text-muted-foreground mt-1">
                                {[q.companySize, q.bottleneck].filter(Boolean).join(" · ")}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeQuoteBrief(q.id)}
                            aria-label="Remove quote brief"
                            className="p-1 text-muted-foreground hover:text-destructive"
                          >
                            <X className="h-3.5 w-3.5 stroke-[1.5]" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <form id="hybrid-quote-form" onSubmit={handleQuoteSubmit} className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Tell us what your team runs today. An implementation engineer replies with a fixed scope, timeline, and license check.
                    </p>

                    <div>
                      <label htmlFor="quote-service" className="block text-xs font-medium mb-1.5">
                        Primary Requirement
                      </label>
                      <select
                        id="quote-service"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value as QuoteBrief["serviceType"])}
                        className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                      >
                        <option value="Xero Setup & Migration">Xero Setup & Migration</option>
                        <option value="SAP Implementation">SAP Implementation</option>
                        <option value="Oracle Solutions">Oracle Solutions</option>
                        <option value="Smart Home Walkthrough">Smart Home Walkthrough</option>
                        <option value="Custom Infrastructure">Custom Infrastructure / Bulk Hardware</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="quote-name" className="block text-xs font-medium mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="David Mensah"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label htmlFor="quote-company" className="block text-xs font-medium mb-1.5">
                          Company (optional)
                        </label>
                        <input
                          id="quote-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Meridian Logistics"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-medium mb-1.5">
                        Work Email
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-notes" className="block text-xs font-medium mb-1.5">
                        Headcount, current software, or floor plan details
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Example: 45 staff across 2 offices migrating from QuickBooks to Xero, plus 8 laptops."
                        className="w-full p-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent resize-none"
                      />
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Footer */}
            {drawerTab === "cart" && items.length > 0 && (
              <div className="border-t border-border p-6 bg-background/60 space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Hardware subtotal</span>
                    <span className="font-mono tabular-nums">${hardwareSubtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>On-site installation</span>
                    <span className="font-mono tabular-nums">
                      {installationTotal > 0 ? `$${installationTotal.toLocaleString()}` : "$0 (optional)"}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-base pt-2 border-t border-border">
                    <span>Total before local tax</span>
                    <span className="font-mono tabular-nums">${total.toLocaleString()}</span>
                  </div>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 stroke-[1.5] shrink-0" />
                  Delivery dates, warranty terms, and setup fees shown prior to payment.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="w-full h-11 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover flex items-center justify-center gap-2 btn-press"
                >
                  Proceed to Secure Checkout
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </Link>
              </div>
            )}

            {drawerTab === "quotes" && !submittedRef && (
              <div className="border-t border-border p-6 bg-background/60 space-y-2.5">
                <button
                  type="submit"
                  form="hybrid-quote-form"
                  className="w-full h-11 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover btn-press"
                >
                  Get My Custom Quote Within 24 Hours
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  No pushy sales calls. You will speak directly with a technical specialist.
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
