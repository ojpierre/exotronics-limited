"use client"

import { Plus, Calendar } from "lucide-react"
import { type SmartLivingKit } from "@/lib/catalog"
import { useStore } from "@/lib/cart-context"
import { toast } from "sonner"

export function SmartLivingActions({ kit }: { kit: SmartLivingKit }) {
  const { addItem, addQuoteBrief, openDrawer } = useStore()

  const handleAddKit = () => {
    addItem({
      id: kit.id,
      sku: kit.sku,
      name: kit.name,
      price: kit.price,
      image: kit.image,
      category: "Smart Living",
      selectedConfig: kit.coverage,
      deliveryWindow: kit.installDays,
      warranty: "2-Year Installation & Hardware Warranty",
    })
    toast.success(`${kit.name} added to your hardware bag.`)
    openDrawer("cart")
  }

  const handleWalkthrough = () => {
    addQuoteBrief({
      serviceType: "Smart Home Walkthrough",
      title: `Walkthrough: ${kit.name}`,
      notes: `Interested in ${kit.name} (${kit.coverage}).`,
      source: "Smart Living Page",
    })
    toast.success("Home walkthrough queued in your quote drawer.")
    openDrawer("quotes")
  }

  return (
    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
      <button
        type="button"
        onClick={handleAddKit}
        className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[2px] bg-primary text-primary-foreground text-xs font-medium hover:bg-accent hover:text-white btn-press"
      >
        <Plus className="h-3.5 w-3.5 stroke-[2]" />
        Reserve Package · ${kit.price.toLocaleString()}
      </button>
      <button
        type="button"
        onClick={handleWalkthrough}
        className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[2px] border border-border text-xs font-medium hover:bg-muted transition-colors btn-press"
      >
        <Calendar className="h-3.5 w-3.5 stroke-[1.5]" />
        Book Walkthrough
      </button>
    </div>
  )
}
