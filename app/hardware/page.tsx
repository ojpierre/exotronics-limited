import { Suspense } from "react"
import { SiteShell } from "@/components/site-shell"
import { HardwareCatalogView } from "@/components/hardware-catalog-view"

export default function HardwarePage() {
  return (
    <SiteShell>
      <Suspense fallback={<div className="min-h-screen pt-32 px-8 text-sm text-muted-foreground">Loading hardware catalog…</div>}>
        <HardwareCatalogView />
      </Suspense>
    </SiteShell>
  )
}
