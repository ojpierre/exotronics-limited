"use client"

import { MessageSquare } from "lucide-react"
import { useStore } from "@/lib/cart-context"

export function StickyEngineerBar() {
  const { openDrawer, compareIds } = useStore()
  const liftForCompare = compareIds.length > 0

  return (
    <button
      type="button"
      onClick={() => openDrawer("quotes")}
      aria-label="Talk to an Exotronics engineer"
      className={`fixed right-5 z-20 inline-flex items-center gap-2.5 h-11 px-4 rounded-[2px] bg-surface-dark text-surface-dark-foreground border border-surface-dark-border text-xs sm:text-[13px] font-medium hover:border-accent btn-press transition-[bottom,border-color] duration-200 ${
        liftForCompare ? "bottom-20" : "bottom-5"
      }`}
      style={{ boxShadow: "var(--shadow-elevated)" }}
    >
      <span className="h-2 w-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Not sure which system fits? Talk to an engineer</span>
      <span className="sm:hidden">Talk to an engineer</span>
      <MessageSquare className="h-3.5 w-3.5 stroke-[1.5] text-surface-dark-muted shrink-0" />
    </button>
  )
}
