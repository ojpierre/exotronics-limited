import { Navigation } from "@/components/navigation"
import { PremiumFooter } from "@/components/premium-footer"
import { AccountSidebar } from "@/components/account-sidebar"
import { OrdersList } from "@/components/orders-list"
import { auth } from "@/auth"
import { db } from "@/lib/db"
import { orders, orderItems } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { redirect } from "next/navigation"

export default async function OrdersPage() {
  const session = await auth()
  
  if (!session?.user?.id) {
    redirect("/login")
  }

  // Fetch orders
  const userOrders = await db.select().from(orders).where(eq(orders.userId, session.user.id)).orderBy(desc(orders.createdAt))
  
  // Fetch items for those orders
  const enrichedOrders = await Promise.all(userOrders.map(async (order) => {
    const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id))
    return {
      ...order,
      items
    }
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
