"use client"

import type React from "react"
import { Navigation } from "./navigation"
import { HybridDrawer } from "./hybrid-drawer"
import { CompareBar } from "./compare-bar"
import { StickyEngineerBar } from "./sticky-engineer-bar"
import { PremiumFooter } from "./premium-footer"

export function SiteShell({
  children,
  darkHero = false,
  showEngineerBar = true,
}: {
  children: React.ReactNode
  darkHero?: boolean
  showEngineerBar?: boolean
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navigation darkHero={darkHero} />
      <main className="flex-1">{children}</main>
      <PremiumFooter />
      <HybridDrawer />
      <CompareBar />
      {showEngineerBar && <StickyEngineerBar />}
    </div>
  )
}
