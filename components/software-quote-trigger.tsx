"use client"

import { ArrowRight } from "lucide-react"
import { useStore, type QuoteBrief } from "@/lib/cart-context"
import { toast } from "sonner"

export function SoftwareQuoteTrigger({
  serviceType,
  title,
  label = "Get My Custom Quote Within 24 Hours",
  className = "",
  source = "Service Detail Page",
}: {
  serviceType: QuoteBrief["serviceType"]
  title: string
  label?: string
  className?: string
  source?: string
}) {
  const { addQuoteBrief, openDrawer } = useStore()

  const handleClick = () => {
    addQuoteBrief({
      serviceType,
      title,
      source,
    })
    toast.success(`${title} added to your quote drawer.`)
    openDrawer("quotes")
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        className ||
        "inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover btn-press"
      }
    >
      {label}
      <ArrowRight className="h-4 w-4 stroke-[1.5]" />
    </button>
  )
}
