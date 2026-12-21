import Link from "next/link"
import type { orders, orderItems } from "@/lib/db/schema"

type Order = Pick<typeof orders.$inferSelect, "id" | "createdAt" | "paymentStatus" | "status" | "tracking" | "totalKes" | "totalUsd" | "shippingKes" | "shippingAddress" | "expiresAt"> & { items: (typeof orderItems.$inferSelect)[]; trackPath?: string | null }

export function OrdersList({ orders }: { orders: Order[] }) {
  if (!orders.length) return <p>No orders yet. <Link className="underline" href="/hardware">Browse hardware</Link></p>
  return <div className="space-y-4">{orders.map(order => {
    const currency = order.totalKes === null ? "USD" : "KES"
    const money = (value: number) => currency + " " + value.toLocaleString("en-KE")
    return <details key={order.id} className="rounded-2xl border p-5 text-sm">
      <summary className="cursor-pointer break-words">
        <strong>{order.id}</strong> / {new Date(order.createdAt).toLocaleDateString("en-KE")} / {order.status}
        {order.totalKes !== null && " / " + order.paymentStatus}
        <b className="block mt-2">{money(order.totalKes ?? Number(order.totalUsd))}</b>
      </summary>
      {order.items.map(line => <div className="flex justify-between border-t py-3 mt-3 gap-4" key={line.id}>
        <span>{line.quantity} x {line.productName} {line.options}{line.installationKes > 0 && " + installation"}</span>
        <span>{money(((line.priceKes ?? Number(line.priceUsd)) + line.installationKes) * Number(line.quantity))}</span>
      </div>)}
      <p>Delivery: {order.shippingAddress} {order.shippingKes !== null && " / " + (order.shippingKes ? money(order.shippingKes) : "free delivery")}</p>
      {order.tracking && <p>Tracking: {order.tracking}</p>}
      <div className="mt-3 flex flex-wrap gap-4">
        {order.trackPath && <Link href={order.trackPath} className="underline font-semibold">Track this order</Link>}
        {order.totalKes !== null && order.paymentStatus !== "PAID" && <Link href={"/checkout?order=" + encodeURIComponent(order.id)} className="underline">View payment details</Link>}
      </div>
    </details>
  })}</div>
}
