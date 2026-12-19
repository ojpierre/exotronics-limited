"use client"

import { MessageSquare } from "lucide-react"
import { useStore } from "@/lib/cart-context"

export function StickyEngineerBar() {
  const { openDrawer, compareIds } = useStore()
  const lift = compareIds.length > 0

  return (
    <button
      type="button"
      onClick={() => openDrawer("quotes")}
      aria-label="Talk to an Exotronics engineer"
      className={`fixed right-5 z-20 inline-flex items-center gap-2 h-11 px-4 rounded-full bg-foreground text-white text-xs font-semibold shadow-lg hover:bg-accent-hover btn-press transition-[bottom] duration-200 ${
        lift ? "bottom-20" : "bottom-5"
      }`}
    >
      <MessageSquare className="h-3.5 w-3.5 stroke-[2]" />
      <span className="hidden sm:inline">Talk to an engineer</span>
      <span className="sm:hidden">Engineer</span>
    </button>
  )
}
