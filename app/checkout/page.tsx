"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ShieldCheck, Truck, Wrench, ArrowLeft } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { useStore, getItemKey } from "@/lib/cart-context"
import { toast } from "sonner"

export default function CheckoutPage() {
  const {
    items,
    quotes,
    hardwareSubtotal,
    installationTotal,
    total,
    toggleInstallation,
    clearCart,
    clearQuotes,
  } = useStore()

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [company, setCompany] = useState("")
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("")
  const [orderRef, setOrderRef] = useState<string | null>(null)

  const estimatedShipping = hardwareSubtotal > 2500 || items.length === 0 ? 0 : 45
  const estimatedTotal = total + estimatedShipping

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim() || !address.trim()) {
      toast.error("Please complete your contact and delivery details.")
      return
    }
    const ref = `EX-${Date.now().toString().slice(-6)}`
    setOrderRef(ref)
    toast.success(`Order ${ref} confirmed.`)
  }

  return (
    <SiteShell showEngineerBar={false}>
      <div className="pt-[68px]">
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-5 flex items-center justify-between gap-4">
            <div>
              <Link
                href="/hardware"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground mb-1"
              >
                <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" />
                Back to Hardware
              </Link>
              <h1 className="font-serif text-3xl font-normal">No-Surprise Checkout</h1>
            </div>
            <p className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              Delivery · Warranty · Installation Shown Prior to Payment
            </p>
          </div>
        </div>

        <section className="py-12 lg:py-16 bg-background min-h-[65vh]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            {orderRef ? (
              <div className="max-w-xl mx-auto bg-card border border-border rounded-[4px] p-8 sm:p-10 space-y-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <CheckCircle2 className="h-6 w-6 stroke-[1.5]" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Confirmation {orderRef}
                  </p>
                  <h2 className="font-serif text-3xl mt-1">Order received cleanly.</h2>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    We sent an itemized invoice and dispatch schedule to <strong>{email}</strong>.
                    {quotes.length > 0
                      ? ` Your ${quotes.length} queued consultation ${quotes.length === 1 ? "brief has" : "briefs have"} been attached to the same engineer.`
                      : ""}
                  </p>
                </div>
                <div className="pt-4 border-t border-border flex flex-wrap gap-3">
                  <Link
                    href="/"
                    onClick={() => {
                      clearCart()
                      clearQuotes()
                    }}
                    className="inline-flex items-center h-10 px-5 rounded-[2px] bg-primary text-primary-foreground text-sm font-medium hover:bg-accent"
                  >
                    Return Home
                  </Link>
                  <Link
                    href="/hardware"
                    onClick={() => {
                      clearCart()
                      clearQuotes()
                    }}
                    className="inline-flex items-center h-10 px-5 rounded-[2px] border border-border text-sm font-medium hover:bg-muted"
                  >
                    Continue Browsing
                  </Link>
                </div>
              </div>
            ) : items.length === 0 && quotes.length === 0 ? (
              <div className="max-w-xl mx-auto bg-card border border-border rounded-[4px] p-10 text-center space-y-4">
                <h2 className="font-serif text-2xl">Your checkout bag is empty.</h2>
                <p className="text-sm text-muted-foreground">
                  Browse commercial laptops, printers, or smart living packages to begin an order.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <Link
                    href="/hardware"
                    className="inline-flex items-center h-10 px-5 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover"
                  >
                    Shop Hardware
                  </Link>
                  <Link
                    href="/software"
                    className="inline-flex items-center h-10 px-5 rounded-[2px] border border-border text-sm font-medium hover:bg-muted"
                  >
                    Explore Software
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left: Customer & Delivery Form */}
                <form onSubmit={handleComplete} className="lg:col-span-7 space-y-8">
                  <div className="bg-card border border-border rounded-[4px] p-6 sm:p-8 space-y-5">
                    <h2 className="font-serif text-2xl">1. Contact & Delivery Details</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="co-name" className="block text-xs font-medium mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="co-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Sarah Kofi"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label htmlFor="co-company" className="block text-xs font-medium mb-1.5">
                          Company (optional)
                        </label>
                        <input
                          id="co-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Kestrel & Partners"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label htmlFor="co-email" className="block text-xs font-medium mb-1.5">
                          Email for Invoice & Tracking *
                        </label>
                        <input
                          id="co-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="finance@company.com"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label htmlFor="co-phone" className="block text-xs font-medium mb-1.5">
                          Direct Phone
                        </label>
                        <input
                          id="co-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 555 014 8200"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label htmlFor="co-address" className="block text-xs font-medium mb-1.5">
                          Delivery Street Address *
                        </label>
                        <input
                          id="co-address"
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="14 Mercer Industrial Way, Suite 2B"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label htmlFor="co-city" className="block text-xs font-medium mb-1.5">
                          City
                        </label>
                        <input
                          id="co-city"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Chicago"
                          className="w-full h-10 px-3 rounded-[2px] bg-background border border-border text-base sm:text-sm outline-none focus:border-accent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Pre-Payment Guarantee Banner */}
                  <div className="bg-secondary border border-border rounded-[4px] p-6 space-y-3">
                    <h2 className="font-serif text-xl">2. Confirmed Terms Before Payment</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-muted-foreground pt-1">
                      <div className="flex items-start gap-2">
                        <Truck className="h-4 w-4 stroke-[1.5] text-accent shrink-0 mt-0.5" />
                        <span>Insured dispatch within listed delivery windows (2–7 business days).</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="h-4 w-4 stroke-[1.5] text-accent shrink-0 mt-0.5" />
                        <span>Full local replacement warranty backed directly by Exotronics.</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Wrench className="h-4 w-4 stroke-[1.5] text-accent shrink-0 mt-0.5" />
                        <span>On-site setup fees itemized transparently. Zero post-order add-ons.</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover btn-press"
                  >
                    Place Order & Confirm Schedule · ${estimatedTotal.toLocaleString()}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    Demo storefront flow: no real card is charged. Purchase orders and corporate invoicing supported.
                  </p>
                </form>

                {/* Right: Itemized Order Summary */}
                <aside className="lg:col-span-5 bg-card border border-border rounded-[4px] p-6 sm:p-7 space-y-6 lg:sticky lg:top-[96px]">
                  <h2 className="font-serif text-2xl border-b border-border pb-3">
                    Itemized Summary
                  </h2>

                  {items.length > 0 && (
                    <div className="space-y-4">
                      {items.map((item) => {
                        const key = getItemKey(item)
                        return (
                          <div key={key} className="pb-4 border-b border-border last:border-b-0">
                            <div className="flex gap-3.5">
                              <div className="relative w-16 h-16 rounded-[2px] overflow-hidden bg-muted shrink-0 image-outline">
                                <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-sm font-medium leading-snug">{item.name}</p>
                                  <span className="font-mono text-sm tabular-nums shrink-0">
                                    ${(item.price * item.quantity).toLocaleString()}
                                  </span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  Qty {item.quantity} · {item.selectedConfig}
                                </p>
                                <p className="font-mono text-[10px] text-muted-foreground mt-1">
                                  Est. {item.deliveryWindow} · {item.warranty}
                                </p>
                              </div>
                            </div>
                            {item.installationFee ? (
                              <label className="mt-2.5 flex items-center justify-between text-xs text-muted-foreground cursor-pointer">
                                <span className="inline-flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={!!item.includeInstallation}
                                    onChange={() => toggleInstallation(key)}
                                    className="accent-[#c84b1c]"
                                  />
                                  Include on-site setup
                                </span>
                                <span className="font-mono tabular-nums">
                                  +${(item.installationFee * item.quantity).toLocaleString()}
                                </span>
                              </label>
                            ) : null}
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {quotes.length > 0 && (
                    <div className="p-4 rounded-[2px] bg-secondary border border-border space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                        Attached Software / Walkthrough Briefs (Quoted Separately)
                      </p>
                      {quotes.map((q) => (
                        <p key={q.id} className="text-xs text-foreground">
                          · {q.title}
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="space-y-2 pt-3 border-t border-border text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Hardware subtotal</span>
                      <span className="font-mono tabular-nums">${hardwareSubtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>On-site installation</span>
                      <span className="font-mono tabular-nums">${installationTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Insured courier delivery</span>
                      <span className="font-mono tabular-nums">
                        {estimatedShipping === 0 ? "Free" : `$${estimatedShipping}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-base pt-3 border-t border-border">
                      <span>Total due before tax</span>
                      <span className="font-mono tabular-nums">${estimatedTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </aside>
              </div>
            )}
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
