import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { AccountSidebar } from "@/components/account-sidebar"
import { OrdersList } from "@/components/orders-list"
import { requireUser } from "@/lib/auth-guards"
import { db } from "@/lib/db"
import { orders, orderItems } from "@/lib/db/schema"
import { eq, desc, inArray } from "drizzle-orm"
import { trackingCode } from "@/lib/order-tracking"

export default async function OrdersPage() {
  const user = await requireUser("/account/orders")

  const userOrders = await db.select({
    id: orders.id, createdAt: orders.createdAt, status: orders.status, paymentStatus: orders.paymentStatus,
    tracking: orders.tracking, totalKes: orders.totalKes, totalUsd: orders.totalUsd,
    shippingAddress: orders.shippingAddress, shippingKes: orders.shippingKes, expiresAt: orders.expiresAt,
  }).from(orders).where(eq(orders.userId, user.id)).orderBy(desc(orders.createdAt))
  const items = userOrders.length ? await db.select().from(orderItems)
    .where(inArray(orderItems.orderId, userOrders.map(order => order.id))) : []
  const enrichedOrders = userOrders.map(order => ({
    ...order, items: items.filter(item => item.orderId === order.id),
    trackPath: order.totalKes === null ? null : "/track?order=" + encodeURIComponent(order.id) + "&code=" + trackingCode(order.id),
  }))

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background pt-24 lg:pt-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-20">
          {/* Page header */}
          <div className="mb-12">
            <h1 className="font-serif text-3xl lg:text-4xl mb-2">My Account</h1>
            <p className="text-muted-foreground">View your order history</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <AccountSidebar />

            <div className="flex-1">
              <h2 className="font-serif text-2xl mb-8">Order History</h2>
              <OrdersList orders={enrichedOrders} />
            </div>
          </div>
        </div>
      </main>
      <PremiumFooter />
    </>
  )
}
