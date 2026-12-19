"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { useStore } from "@/lib/cart-context"
import { softwareSolutions } from "@/lib/catalog"
import { toast } from "sonner"

type TeamSize = "1-25" | "26-150" | "150+"
type Bottleneck = "accounting" | "inventory" | "erp"

export function SoftwareSelector({ dark = true }: { dark?: boolean }) {
  const { addQuoteBrief, openDrawer } = useStore()
  const [teamSize, setTeamSize] = useState<TeamSize>("26-150")
  const [bottleneck, setBottleneck] = useState<Bottleneck>("inventory")

  const recommendation = useMemo(() => {
    if (bottleneck === "accounting" && teamSize !== "150+") {
      return {
        slug: "xero" as const,
        reason:
          "For under 150 staff focused on clean books, live bank feeds, and fast invoicing, Xero deploys in 10–14 days without enterprise licensing overhead.",
      }
    }
    if (teamSize === "150+" && bottleneck === "erp") {
      return {
        slug: "oracle" as const,
        reason:
          "At 150+ employees running multi-entity finance and high-volume databases, Oracle delivers the core licensing control and active-standby resilience required.",
      }
    }
    if (bottleneck === "accounting" && teamSize === "150+") {
      return {
        slug: "sap" as const,
        reason:
          "Multi-branch teams above 150 staff outgrow standalone accounting quickly. SAP connects consolidated finance with procurement approvals and audit controls.",
      }
    }
    return {
      slug: "sap" as const,
      reason:
        "When inventory counts and accounting balances stop agreeing across warehouses or branches, SAP unifies purchasing, stock, and finance inside one ledger.",
    }
  }, [teamSize, bottleneck])

  const matched = softwareSolutions.find((s) => s.slug === recommendation.slug)!

  const handleQueueQuote = () => {
    const sizeLabel =
      teamSize === "1-25"
        ? "1–25 employees"
        : teamSize === "26-150"
          ? "26–150 employees"
          : "150+ employees"
    const bottleneckLabel =
      bottleneck === "accounting"
        ? "Accounting & cash flow"
        : bottleneck === "inventory"
          ? "Inventory & purchasing"
          : "Full multi-branch ERP"

    addQuoteBrief({
      serviceType:
        matched.slug === "xero"
          ? "Xero Setup & Migration"
          : matched.slug === "sap"
            ? "SAP Implementation"
            : "Oracle Solutions",
      title: `${matched.name} (${sizeLabel})`,
      companySize: sizeLabel,
      bottleneck: bottleneckLabel,
      source: "Guided Software Selector",
    })
    toast.success(`${matched.name} brief added to your quote drawer.`)
    openDrawer("quotes")
  }

  const surfaceClass = dark
    ? "bg-surface-dark-elevated border-surface-dark-border text-surface-dark-foreground"
    : "bg-card border-border text-foreground"
  const mutedClass = dark ? "text-surface-dark-muted" : "text-muted-foreground"
  const optionInactive = dark
    ? "border-surface-dark-border text-surface-dark-foreground/85 hover:border-white/40 bg-transparent"
    : "border-border text-foreground hover:border-border-strong bg-background"
  const optionActive = dark
    ? "border-accent bg-accent/15 text-white"
    : "border-accent bg-accent/8 text-foreground"

  return (
    <div
      id="selector"
      className={`border rounded-[4px] overflow-hidden ${surfaceClass}`}
    >
      <div className={`px-6 py-4 border-b flex flex-wrap items-center justify-between gap-2 ${dark ? "border-surface-dark-border" : "border-border"}`}>
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${mutedClass}`}>
            Guided Software Selector · 3-Step Match
          </span>
        </div>
        <span className={`font-mono text-[11px] ${mutedClass}`}>
          Instant recommendation → pre-filled quote
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Questions 1 & 2 */}
        <div className={`lg:col-span-7 p-6 sm:p-8 space-y-7 border-b lg:border-b-0 lg:border-r ${dark ? "border-surface-dark-border" : "border-border"}`}>
          <fieldset>
            <legend className="text-sm font-medium mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-accent">01</span>
              How many employees do you have?
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: "1-25", label: "1–25 staff", sub: "Single office" },
                  { id: "26-150", label: "26–150 staff", sub: "Growing / multi-site" },
                  { id: "150+", label: "150+ staff", sub: "Enterprise scale" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTeamSize(opt.id)}
                  className={`text-left p-3.5 rounded-[2px] border transition-[border-color,background-color] duration-150 ${
                    teamSize === opt.id ? optionActive : optionInactive
                  }`}
                >
                  <span className="block text-sm font-medium">{opt.label}</span>
                  <span className={`block text-xs mt-0.5 ${mutedClass}`}>{opt.sub}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-medium mb-3 flex items-center gap-2">
              <span className="font-mono text-xs text-accent">02</span>
              What is your primary bottleneck today?
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: "accounting", label: "Accounting", sub: "Books, tax & bank feeds" },
                  { id: "inventory", label: "Inventory", sub: "Stock, orders & branches" },
                  { id: "erp", label: "Full ERP", sub: "Multi-entity & DB scale" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBottleneck(opt.id)}
                  className={`text-left p-3.5 rounded-[2px] border transition-[border-color,background-color] duration-150 ${
                    bottleneck === opt.id ? optionActive : optionInactive
                  }`}
                >
                  <span className="block text-sm font-medium">{opt.label}</span>
                  <span className={`block text-xs mt-0.5 ${mutedClass}`}>{opt.sub}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Step 3: Live Recommendation */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className={`font-mono text-[11px] uppercase tracking-[0.12em] flex items-center gap-2 ${mutedClass}`}>
              <span className="text-accent">03</span>
              Recommended System
            </p>
            <h3 className="font-serif text-3xl font-medium mt-2 leading-tight">
              {matched.name}
            </h3>
            <p className={`text-sm leading-relaxed mt-3 ${mutedClass}`}>
              {recommendation.reason}
            </p>
            <ul className="mt-5 space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 stroke-[1.5] text-accent shrink-0" />
                <span>Typical timeline: <strong className="font-mono font-medium">{matched.typicalTimeline}</strong></span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 stroke-[1.5] text-accent shrink-0" />
                <span>Best fit: {matched.employeeRange}</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleQueueQuote}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover btn-press"
            >
              Pre-Fill Quote Brief
              <ArrowRight className="h-4 w-4 stroke-[1.5]" />
            </button>
            <Link
              href={`/software/${matched.slug}`}
              className={`inline-flex items-center h-11 px-4 rounded-[2px] border text-sm font-medium transition-colors ${
                dark
                  ? "border-surface-dark-border text-surface-dark-foreground hover:border-white/40"
                  : "border-border text-foreground hover:bg-muted"
              }`}
            >
              View Scope
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
