"use client"

import { ArrowRight } from "lucide-react"
import { useStore, type QuoteBrief } from "@/lib/cart-context"
import { toast } from "sonner"

export function SoftwareQuoteTrigger({
  serviceType,
  title,
  label = "Get 24h Quote",
  className = "",
  source = "Service Page",
}: {
  serviceType: QuoteBrief["serviceType"]
  title: string
  label?: string
  className?: string
  source?: string
}) {
  const { addQuoteBrief, openDrawer } = useStore()

  const handleClick = () => {
    addQuoteBrief({ serviceType, title, source })
    toast.success(`${title} added to Quotes.`)
    openDrawer("quotes")
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        className ||
        "inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-foreground text-white text-sm font-semibold hover:bg-accent-hover btn-press"
      }
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </button>
  )
}
