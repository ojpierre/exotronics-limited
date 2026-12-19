"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ArrowLeft } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { useStore, getItemKey } from "@/lib/cart-context"
import { toast } from "sonner"

export default function CheckoutPage() {
  const { items, quotes, hardwareSubtotal, installationTotal, total, toggleInstallation, clearCart, clearQuotes } = useStore()
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [orderRef, setOrderRef] = useState<string | null>(null)

  const shipping = hardwareSubtotal > 2500 || items.length === 0 ? 0 : 45
  const finalTotal = total + shipping

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName.trim() || !email.trim() || !address.trim()) {
      toast.error("Please fill in name, email, and address.")
      return
    }
    const ref = `EX-${Date.now().toString().slice(-6)}`
    setOrderRef(ref)
    toast.success(`Order ${ref} confirmed.`)
  }

  return (
    <SiteShell showEngineerBar={false}>
      <div className="pt-[74px] bg-surface-soft min-h-[85vh]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-10">
          <Link href="/hardware" className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to catalog
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] mb-8">Checkout</h1>

          {orderRef ? (
            <div className="max-w-lg bg-white rounded-[28px] p-8 sm:p-10 space-y-4 border border-border">
              <div className="h-12 w-12 rounded-full bg-pastel-sage flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold">Order {orderRef} confirmed</h2>
              <p className="text-sm text-muted-foreground">
                Invoice and delivery schedule sent to <strong>{email}</strong>.
              </p>
              <Link
                href="/"
                onClick={() => { clearCart(); clearQuotes() }}
                className="inline-flex h-11 px-6 items-center rounded-full bg-foreground text-white text-sm font-semibold"
              >
                Return home
              </Link>
            </div>
          ) : items.length === 0 && quotes.length === 0 ? (
            <div className="max-w-lg bg-white rounded-[28px] p-10 text-center space-y-4 border border-border">
              <h2 className="text-xl font-bold">Your bag is empty</h2>
              <Link href="/hardware" className="inline-flex h-10 px-5 items-center rounded-full bg-foreground text-white text-xs font-semibold">
                Browse hardware
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-8 border border-border space-y-4">
                <h2 className="text-xl font-bold mb-2">Delivery details</h2>
                <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" className="w-full h-11 px-4 rounded-2xl bg-secondary text-base sm:text-sm outline-none" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email for invoice & tracking" className="w-full h-11 px-4 rounded-2xl bg-secondary text-base sm:text-sm outline-none" />
                <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Delivery street address & city" className="w-full h-11 px-4 rounded-2xl bg-secondary text-base sm:text-sm outline-none" />
                <button type="submit" className="w-full h-12 rounded-full bg-foreground text-white text-sm font-semibold hover:bg-accent-hover btn-press mt-2">
                  Confirm Order · ${finalTotal.toLocaleString()}
                </button>
                <p className="text-center text-xs text-muted-foreground">Delivery window, warranty & setup fees itemized on the right.</p>
              </form>

              <aside className="lg:col-span-5 bg-white rounded-[28px] p-6 sm:p-7 border border-border space-y-5">
                <h2 className="text-xl font-bold">Summary</h2>
                <div className="space-y-4">
                  {items.map((item) => {
                    const key = getItemKey(item)
                    return (
                      <div key={key} className="space-y-2 pb-4 border-b border-border last:border-b-0">
                        <div className="flex gap-3">
                          <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-secondary shrink-0">
                            <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between gap-2 text-sm font-semibold">
                              <span className="truncate">{item.name}</span>
                              <span className="tabular-nums">${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">Qty {item.quantity} · {item.deliveryWindow}</p>
                          </div>
                        </div>
                        {item.installationFee ? (
                          <label className="flex justify-between text-xs text-muted-foreground cursor-pointer">
                            <span className="inline-flex items-center gap-2">
                              <input type="checkbox" checked={!!item.includeInstallation} onChange={() => toggleInstallation(key)} className="accent-[#141416]" />
                              On-site setup
                            </span>
                            <span className="tabular-nums">+${(item.installationFee * item.quantity).toLocaleString()}</span>
                          </label>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
                <div className="space-y-1.5 pt-3 border-t border-border text-sm">
                  <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span className="tabular-nums">${hardwareSubtotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>Setup</span><span className="tabular-nums">${installationTotal.toLocaleString()}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>Delivery</span><span className="tabular-nums">{shipping === 0 ? "Free" : `$${shipping}`}</span></div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-border"><span>Total</span><span className="tabular-nums">${finalTotal.toLocaleString()}</span></div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>
    </SiteShell>
  )
}
