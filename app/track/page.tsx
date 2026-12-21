import Link from "next/link"
import { SiteShell } from "@/components/site-shell"
import { trackedOrder, validTrackingCode } from "@/lib/order-tracking"
import { findOrder } from "./actions"

export const metadata = { title: "Track your order | Exotronics", robots: { index: false, follow: false } }

const field = "mt-2 block w-full rounded-xl border bg-white p-3 text-base font-normal"
const panel = "rounded-3xl border bg-white p-6 sm:p-8 space-y-5"
const kes = (value: number) => "KES " + value.toLocaleString("en-KE")
const stages = [["PENDING", "Order received"], ["PROCESSING", "Being prepared"], ["SHIPPED", "Dispatched"], ["DELIVERED", "Delivered"]] as const
const errors: Record<string, string> = {
  format: "Enter the order number from your email (it starts with EX-) and the email you used at checkout.",
  notfound: "We couldn't find an order with those details. Check the order number and email.",
  wait: "Too many attempts. Please wait 15 minutes and try again.",
  link: "That tracking link is not valid. Look the order up below.",
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function TrackPage({ searchParams }: Props) {
  const params = await searchParams
  const one = (key: string) => typeof params[key] === "string" ? params[key] as string : ""
  const id = one("order").toUpperCase()
  const code = one("code")
  let error = errors[one("error")] ?? ""
  const order = id && code ? (validTrackingCode(id, code) ? await trackedOrder(id) : null) : null
  if (id && code && !order) error = errors.link

  return <SiteShell showEngineerBar={false}>
    <main className="pt-28 pb-20 min-h-screen bg-surface-soft">
      <div className="mx-auto max-w-2xl px-4 space-y-6">
        <h1 className="text-3xl font-extrabold">Track your order</h1>
        {order ? <OrderStatus order={order} /> : <form action={findOrder} className={panel}>
          <p>Enter the order number from your confirmation email and the email address you used at checkout.</p>
          <label className="block font-semibold">Order number
            <input className={field} name="order" required defaultValue={id} placeholder="EX-…" autoComplete="off" pattern="[Ee][Xx]-[0-9A-Fa-f]{16}" />
          </label>
          <label className="block font-semibold">Email
            <input className={field} name="email" type="email" required autoComplete="email" />
          </label>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <button className="w-full rounded-full bg-foreground text-background font-semibold px-5 py-4">Find my order</button>
          <p className="text-sm text-muted-foreground">Have an account? <Link className="underline" href="/account/orders">See all your orders</Link>.</p>
        </form>}
      </div>
    </main>
  </SiteShell>
}

function OrderStatus({ order }: { order: NonNullable<Awaited<ReturnType<typeof trackedOrder>>> }) {
  const cancelled = order.status === "CANCELLED"
  const paid = order.payment === "PAID"
  const reached = stages.findIndex(([key]) => key === order.status)
  const headline = cancelled ? "This order was cancelled."
    : order.payment === "REVIEW" ? "Your payment is being reviewed. Please do not pay again; we will contact you."
    : !paid ? (order.expired ? "This order was not paid and its reservation has ended." : "Awaiting M-Pesa payment.")
    : stages[reached]?.[1] ?? "Order received"
  return <section className={panel} aria-live="polite">
    <div>
      <p className="text-sm text-muted-foreground">Order {order.id} · placed {order.createdAt.toLocaleDateString("en-KE", { timeZone: "Africa/Nairobi", day: "numeric", month: "short", year: "numeric" })}</p>
      <h2 className="mt-1 text-2xl font-bold">{headline}</h2>
    </div>
    {paid && !cancelled && <ol className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4" aria-label="Order progress">
      {stages.map(([key, label], i) => <li key={key} aria-current={key === order.status ? "step" : undefined}
        className={"rounded-full px-3 py-2 text-center " + (i <= reached ? "bg-foreground text-background font-semibold" : "bg-secondary text-muted-foreground")}>{label}</li>)}
    </ol>}
    {order.tracking && <p><b>Tracking number:</b> {order.tracking}</p>}
    <ul className="divide-y border-y text-sm">
      {order.items.map((item, i) => <li key={i} className="py-3">{item.quantity} × {item.name}{item.options && " · " + item.options}{item.installation && " + installation"}</li>)}
    </ul>
    <div className="space-y-1 text-sm">
      <p className="flex justify-between"><span>Delivery</span><span>{order.shippingKes ? kes(order.shippingKes) : "Free"}</span></p>
      <p className="flex justify-between font-bold text-base"><span>{paid ? "Total paid" : "Total"}</span><span>{kes(order.totalKes)}</span></p>
      {order.receipt && <p className="text-muted-foreground">M-Pesa receipt: {order.receipt}</p>}
    </div>
    <p className="text-sm text-muted-foreground">Questions? Reply to your order email or <Link className="underline" href="/about">contact us</Link>.</p>
  </section>
}
