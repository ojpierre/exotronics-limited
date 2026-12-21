"use client"

import { useEffect, useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useSession } from "next-auth/react"
import { SiteShell } from "@/components/site-shell"
import { getItemKey, useStore } from "@/lib/cart-context"
import { MPESA_MAX_KES } from "@/lib/checkout"

const money = (value: number) => "KES " + value.toLocaleString("en-KE")
const usd = (value: number) => "$" + value.toLocaleString("en-US")
const field = "mt-2 block w-full rounded-xl border bg-white p-3 text-base font-normal"
const button = "w-full rounded-full bg-foreground text-background font-semibold px-5 py-4 disabled:opacity-50"
const panel = "rounded-3xl border bg-white p-6 sm:p-8 space-y-5"
type Payment = {
  status: "UNPAID" | "PENDING" | "FAILED" | "PAID" | "REVIEW"
  receipt?: string; totalKes: number; expiresAt: string; cancelled: boolean
  fulfilment?: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED"; tracking?: string | null
}
const stages = { PENDING: "Order received", PROCESSING: "Being prepared", SHIPPED: "Dispatched", DELIVERED: "Delivered" } as const

async function request(url: string, body?: unknown) {
  const res = await fetch(url, body ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  } : { cache: "no-store" })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || "Request unavailable. Please try again.")
  return data
}

function PaymentPanel({ id }: { id: string }) {
  const endpoint = "/api/orders/" + encodeURIComponent(id) + "/payments"
  const [payment, setPayment] = useState<Payment>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [refresh, setRefresh] = useState(0)
  useEffect(() => {
    let stopped = false
    let timer: ReturnType<typeof setTimeout>
    async function check() {
      try {
        const result = await request(endpoint)
        if (stopped) return
        setPayment(result)
        if (result.status === "PENDING") timer = setTimeout(check, 6000)
        // Keep the progress bar current while a paid order is still on its way.
        else if (result.status === "PAID" && !["DELIVERED", "CANCELLED"].includes(result.fulfilment)) timer = setTimeout(check, 30000)
      } catch {
        if (!stopped) setError("Cannot read payment status. Check your connection or sign in to the account that placed this order.")
      }
    }
    if (!busy) void check()
    return () => { stopped = true; clearTimeout(timer) }
  }, [endpoint, busy, refresh])

  async function push(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const phone = new FormData(e.currentTarget).get("phone")
    setBusy(true)
    setPayment(undefined)
    setError("")
    try { await request(endpoint, { phone }) }
    catch (err) { setError(err instanceof Error ? err.message : "Check payment status before retrying.") }
    finally { setBusy(false) }
  }

  const expired = payment && (payment.cancelled || Date.parse(payment.expiresAt) <= Date.now())
  return <section className={panel + " max-w-xl mx-auto"}>
    <p className="text-sm break-all">Order {id}</p>
    {payment && <h2 className="text-3xl font-bold">{money(payment.totalKes)}</h2>}
    <div aria-live="polite">
      {!payment && !error && (busy ? "Requesting M-Pesa prompt..." : "Checking payment...")}
      {payment?.status === "PAID" ? <><strong>Payment received</strong><p>{payment.receipt && "M-Pesa receipt: " + payment.receipt}</p>
        {payment.fulfilment && payment.fulfilment !== "CANCELLED" && <ol className="mt-4 grid grid-cols-4 gap-2 text-xs" aria-label="Order progress">
          {Object.entries(stages).map(([key, label], i) => {
            const reached = i <= Object.keys(stages).indexOf(payment.fulfilment!)
            return <li key={key} aria-current={key === payment.fulfilment ? "step" : undefined}
              className={"rounded-full px-2 py-1 text-center " + (reached ? "bg-foreground text-background font-semibold" : "bg-secondary text-muted-foreground")}>{label}</li>
          })}
        </ol>}
        {payment.tracking && <p className="mt-2">Tracking: {payment.tracking}</p>}
        <p className="mt-2 text-sm text-muted-foreground">A confirmation has been emailed to you.</p></>
        : payment?.status === "REVIEW" ? "Your payment needs review. Please do not pay again. Keep your receipt and order number."
        : payment?.status === "PENDING" ? "Check your phone for the M-Pesa prompt. We are waiting for confirmation. Do not pay twice."
        : expired ? "This reservation has ended. Contact us if money was deducted."
        : payment?.status === "FAILED" ? "Payment was unsuccessful. Check your phone number before retrying." : null}
    </div>
    {payment && !expired && ["UNPAID","FAILED"].includes(payment.status) && <form onSubmit={push} className="space-y-4">
      <label className="block font-semibold">M-Pesa number<input className={field} type="tel" name="phone" required placeholder="0712 345 678" /></label>
      <p className="text-sm">Reserved until {new Date(payment.expiresAt).toLocaleTimeString("en-KE")}. Enter your PIN only on your phone.</p>
      <button disabled={busy} className={button}>Pay {money(payment.totalKes)} with M-Pesa</button>
    </form>}
    {error && <p role="alert" className="text-red-700">{error}</p>}
    <div className="flex flex-wrap justify-between gap-4 text-sm">
      <button disabled={busy} className="underline" onClick={() => { setError(""); setRefresh(n => n+1) }}>Refresh status</button>
      <Link href="/hardware">Continue shopping</Link>
    </div>
  </section>
}

export default function CheckoutPage({ addresses }: { addresses: { id: string; label: string; address: string; phone: string | null }[] }) {
  const [address, setAddress] = useState("")
  const [phone, setPhone] = useState("")
  const id = useSearchParams().get("order")
  const router = useRouter()
  const { data: session } = useSession()
  const { items, quotes, catalog, clearCart, openDrawer, toggleInstallation } = useStore()
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const ready = catalog.enabled && catalog.shipping !== null && items.every(i => i.priceKes !== undefined)
  // Shoppers browse in USD; M-Pesa charges these whole-shilling amounts, which the server re-checks.
  const kesItems = items.map(i => ({ ...i, price: i.priceKes ?? 0,
    installationFee: i.installationFee ? i.installationKes : undefined }))
  const goods = kesItems.reduce((sum, i) => sum + (i.price + (i.includeInstallation ? i.installationFee ?? 0 : 0)) * i.quantity, 0)
  const due = goods + (catalog.shipping ?? 0)
  const overLimit = ready && due > MPESA_MAX_KES

  async function reserve(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy || !ready || overLimit) return
    setBusy(true)
    setError("")
    try {
      const body = { ...Object.fromEntries(new FormData(e.currentTarget)), items: kesItems, total: due }
      const fingerprint = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(body))))).join("-")
      const storageKey = "checkout-" + fingerprint
      const key = sessionStorage.getItem(storageKey) || crypto.randomUUID()
      sessionStorage.setItem(storageKey, key)
      const order = await request("/api/orders", { ...body, key })
      sessionStorage.removeItem(storageKey)
      router.replace("/checkout?order=" + encodeURIComponent(order.id))
      clearCart()
      setBusy(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order unavailable. Please retry.")
      setBusy(false)
    }
  }

  return <SiteShell showEngineerBar={false}>
    <main className="pt-28 pb-20 min-h-screen bg-surface-soft">
      <div className="mx-auto max-w-5xl px-4 space-y-6">
        <h1 className="text-3xl font-extrabold">{id ? "Payment" : "Checkout"}</h1>
        {id ? <PaymentPanel key={id} id={id} /> : <>
          {quotes.length > 0 && <div className="rounded-2xl bg-pastel-sky p-5">
            {quotes.length} quote request(s) are separate from payment. <button className="underline" onClick={() => openDrawer("quotes")}>Review and send quotes</button>
          </div>}
          {!items.length ? <Link className="block underline" href="/hardware">{busy ? "Opening order..." : "Browse hardware"}</Link> :
          <div className="grid gap-6 md:grid-cols-2 items-start">
            <section className={panel}>
              <h2 className="font-bold text-xl">Order summary</h2>
              {items.map(item => <div key={getItemKey(item)} className="border-b pb-4 space-y-2 text-sm">
                <div className="flex justify-between gap-3"><b>{item.quantity} x {item.name}</b><span className="text-right">{usd(item.price*item.quantity)}{item.priceKes !== undefined && <span className="block text-muted-foreground">{money(item.priceKes*item.quantity)}</span>}</span></div>
                <p>{[item.selectedConfig,item.selectedFinish].filter(Boolean).join(" / ")}</p>
                {!!item.installationFee && <label><input type="checkbox" checked={!!item.includeInstallation} onChange={() => toggleInstallation(getItemKey(item))} disabled={busy}/> Installation +{usd(item.installationFee * item.quantity)}{item.installationKes !== undefined && " (" + money(item.installationKes * item.quantity) + ")"}</label>}
              </div>)}
              {ready ? <div className="space-y-1">
                <p className="flex justify-between"><span>Items</span><span>{money(goods)}</span></p>
                <p className="flex justify-between"><span>Delivery</span><span>{catalog.shipping ? money(catalog.shipping) : "Free"}</span></p>
                <p className="flex justify-between font-bold text-xl"><span>Total to pay</span><span>{money(due)}</span></p>
                {catalog.rate && <p className="text-xs text-muted-foreground">USD prices converted at 1 USD = KES {catalog.rate.toLocaleString("en-KE")}. You pay in KES by M-Pesa.</p>}
              </div> : <p className="font-bold text-xl">Subtotal: {usd(items.reduce((sum, i) => sum + i.price * i.quantity, 0))}</p>}
              <button className="underline text-sm" disabled={busy} onClick={() => openDrawer("cart")}>Edit bag</button>
            </section>
            <form className={panel} onSubmit={reserve}>
              <h2 className="font-bold text-xl">Delivery details</h2>
              {!session?.user && <p className="text-sm">Continue as a guest or <Link href="/login?returnTo=/checkout" className="underline">sign in</Link> to save this order.</p>}
              <label className="block">Full name<input className={field} name="name" required minLength={2} defaultValue={session?.user?.name ?? ""} autoComplete="name"/></label>
              <label className="block">Email<input className={field} name="email" type="email" required defaultValue={session?.user?.email ?? ""} autoComplete="email"/></label>
              {!!addresses.length && <label className="block">Saved address
                <select className={field} defaultValue="" onChange={e => {
                  const selected = addresses.find(a => a.id === e.target.value)
                  setAddress(selected?.address ?? "")
                  setPhone(selected?.phone?.replace(/[ ()-]/g, "") ?? "")
                }}>
                  <option value="">Enter a new address</option>
                  {addresses.map(a => <option key={a.id} value={a.id}>{a.label}: {a.address}</option>)}
                </select>
              </label>}
              <label className="block">Mobile number<input className={field} name="phone" type="tel" required value={phone} onChange={e => setPhone(e.target.value)} placeholder="0712345678" pattern="(0|[+]?254)[17][0-9]{8}" autoComplete="tel"/></label>
              <label className="block">Town and delivery address<textarea className={field} required minLength={5} name="address" value={address} onChange={e => setAddress(e.target.value)} autoComplete="street-address"/></label>
              {!ready && <p>Online payment is not available. No order has been placed.</p>}
              {overLimit && <p role="alert" className="rounded-2xl bg-pastel-sky p-4 text-sm">M-Pesa accepts up to {money(MPESA_MAX_KES)} per payment. Remove items to pay online, or <button type="button" className="underline font-semibold" onClick={() => openDrawer("quotes")}>request a quote</button> and we will arrange a bank transfer.</p>}
              {error && <p role="alert" className="text-red-700">{error}</p>}
              <button className={button} disabled={!ready || overLimit || busy}>{busy ? "Reserving..." : "Reserve for 20 minutes and continue"}</button>
            </form>
          </div>}
        </>}
      </div>
    </main>
  </SiteShell>
}
