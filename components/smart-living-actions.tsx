"use client"

import { Plus, Calendar } from "lucide-react"
import { type SmartLivingKit } from "@/lib/catalog"
import { useStore } from "@/lib/cart-context"
import { toast } from "sonner"

export function SmartLivingActions({ kit }: { kit: SmartLivingKit }) {
  const { addItem, addQuoteBrief, openDrawer } = useStore()

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-3">
      <button
        type="button"
        disabled={kit.inStock === false}
        onClick={() => {
          addItem({
      priceKes: kit.priceKes, installationKes: kit.installationKes, installationFee: kit.installationFee,
            id: kit.id,
            sku: kit.sku,
            name: kit.name,
            price: kit.price,
            image: kit.image,
            category: "Smart Living",
            selectedConfig: kit.coverage,
            deliveryWindow: kit.installDays,
            warranty: "2-Year Install & Hardware Warranty",
          })
          toast.success(`${kit.name} added to bag.`)
          openDrawer("cart")
        }}
        className="inline-flex h-10 px-4 items-center gap-1.5 rounded-full bg-foreground text-white text-xs font-semibold hover:bg-accent-hover btn-press"
      >
        <Plus className="h-3.5 w-3.5" />
        {kit.inStock === false ? "Out of stock" : "Reserve"} / ${kit.price.toLocaleString()}
      </button>
      <button
        type="button"
        onClick={() => {
          addQuoteBrief({
            serviceType: "Smart Home Walkthrough",
            title: `Walkthrough: ${kit.name}`,
            source: "Smart Living Page",
          })
          toast.success("Walkthrough added to Quotes.")
          openDrawer("quotes")
        }}
        className="inline-flex h-10 px-4 items-center gap-1.5 rounded-full bg-white border border-border text-xs font-semibold hover:bg-secondary btn-press"
      >
        <Calendar className="h-3.5 w-3.5" />
        Walkthrough
      </button>
    </div>
  )
}
