"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Package, Truck, CheckCircle } from "lucide-react"

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case "DELIVERED":
      return <CheckCircle className="h-4 w-4" />
    case "SHIPPED":
      return <Truck className="h-4 w-4" />
    default:
      return <Package className="h-4 w-4" />
  }
}

export function OrdersList({ orders }: { orders: any[] }) {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(orders[0]?.id || null)

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
        <p className="text-muted-foreground mb-6">You haven't placed any orders yet.</p>
        <Link
          href="/shop"
          className="text-sm tracking-[0.15em] uppercase underline underline-offset-4 hover:no-underline transition-all"
        >
          Start Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order, index) => (
        <motion.div
          key={order.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="border border-border"
        >
          {/* Order header */}
          <button
            onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
            className="w-full p-6 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
              <span className="font-mono text-sm">{order.id.split("-")[0]}...</span>
              <span className="text-sm text-muted-foreground">
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
              <span className={`flex items-center gap-1.5 text-sm ${order.status === 'DELIVERED' ? 'text-green-600' : 'text-amber-600'}`}>
                <StatusIcon status={order.status} />
                {order.status}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm hidden sm:block">${Number(order.totalUsd).toLocaleString()}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  expandedOrder === order.id ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          {/* Order details */}
          <AnimatePresence>
            {expandedOrder === order.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-6 pt-0 border-t border-border">
                  <div className="space-y-4 pt-6">
                    {order.items?.map((item: any) => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="w-16 h-20 bg-muted flex-shrink-0 relative overflow-hidden">
                          {/* Placeholder since images aren't stored in DB in this simple version */}
                          <div className="w-full h-full bg-gray-200" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-serif text-sm group-hover:underline">{item.productName}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <div className="text-sm">${(Number(item.priceUsd) * Number(item.quantity)).toLocaleString()}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-6 pt-6 border-t border-border">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Order Total: </span>
                      <span className="font-medium">${Number(order.totalUsd).toLocaleString()}</span>
                    </div>
                    <div className="flex gap-4">
                      {order.status !== "DELIVERED" && (
                        <button className="text-sm underline underline-offset-4 hover:no-underline transition-all">
                          Track Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  )
}
