"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useStore } from "@/lib/cart-context"
import { softwareSolutions } from "@/lib/catalog"
import { toast } from "sonner"

type TeamSize = "1-25" | "26-150" | "150+"
type Bottleneck = "accounting" | "inventory" | "erp"

export function SoftwareSelector(_props: { dark?: boolean }) {
  const { addQuoteBrief, openDrawer } = useStore()
  const [teamSize, setTeamSize] = useState<TeamSize>("26-150")
  const [bottleneck, setBottleneck] = useState<Bottleneck>("inventory")

  const recommendation = useMemo(() => {
    if (bottleneck === "accounting" && teamSize !== "150+") {
      return {
        slug: "xero" as const,
        reason: "Fast cloud accounting with live bank feeds. Live in 10–14 days.",
      }
    }
    if (teamSize === "150+" && bottleneck === "erp") {
      return {
        slug: "oracle" as const,
        reason: "Multi-entity database power with audited licensing and HA failover.",
      }
    }
    return {
      slug: "sap" as const,
      reason: "Connects finance, purchasing, and branch stock inside one system.",
    }
  }, [teamSize, bottleneck])

  const matched = softwareSolutions.find((s) => s.slug === recommendation.slug)!

  const handleQueueQuote = () => {
    const sizeLabel =
      teamSize === "1-25" ? "1–25 staff" : teamSize === "26-150" ? "26–150 staff" : "150+ staff"
    addQuoteBrief({
      serviceType:
        matched.slug === "xero"
          ? "Xero Setup & Migration"
          : matched.slug === "sap"
            ? "SAP Implementation"
            : "Oracle Solutions",
      title: `${matched.name} (${sizeLabel})`,
      companySize: sizeLabel,
      bottleneck,
      source: "Software Selector",
    })
    toast.success(`${matched.name} added to your quote drawer.`)
    openDrawer("quotes")
  }

  return (
    <div id="selector" className="bg-white rounded-[26px] border border-border p-6 sm:p-8 shadow-[0_8px_30px_-14px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Step 1 & 2 */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2.5">
              1. Team size
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "1-25", label: "1–25 staff" },
                  { id: "26-150", label: "26–150 staff" },
                  { id: "150+", label: "150+ staff" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTeamSize(opt.id)}
                  className={`h-10 px-5 rounded-full text-sm font-medium transition-colors ${
                    teamSize === opt.id
                      ? "bg-foreground text-white"
                      : "bg-secondary text-foreground hover:bg-border"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-2.5">
              2. Main bottleneck
            </p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "accounting", label: "Accounting" },
                  { id: "inventory", label: "Inventory" },
                  { id: "erp", label: "Full ERP" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBottleneck(opt.id)}
                  className={`h-10 px-5 rounded-full text-sm font-medium transition-colors ${
                    bottleneck === opt.id
                      ? "bg-foreground text-white"
                      : "bg-secondary text-foreground hover:bg-border"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3 Recommendation */}
        <div className="lg:col-span-5 banner-ice-peach rounded-[22px] p-6 space-y-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground/60">
              Recommended Match
            </p>
            <h3 className="text-2xl font-bold text-foreground mt-1">{matched.name}</h3>
            <p className="text-sm text-foreground/75 mt-1.5 leading-relaxed">
              {recommendation.reason}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleQueueQuote}
              className="inline-flex h-10 px-5 items-center gap-1.5 rounded-full bg-foreground text-white text-xs font-semibold hover:bg-accent-hover btn-press"
            >
              Get 24h Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/software/${matched.slug}`}
              className="inline-flex h-10 px-4 items-center rounded-full bg-white text-foreground text-xs font-semibold hover:bg-secondary transition-colors"
            >
              View scope
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
