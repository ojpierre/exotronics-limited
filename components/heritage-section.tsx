"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { caseStudies } from "@/lib/catalog"
import { SoftwareSelector } from "./software-selector"

export function HeritageSection() {
  return (
    <>
      {/* Editorial Full-Bleed Rounded Lifestyle Frame with 3 Floating Glass Cards (exact reference look!) */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="relative rounded-[28px] overflow-hidden min-h-[500px] sm:min-h-[560px] flex flex-col justify-between p-5 sm:p-8 image-outline">
            <Image
              src="/images/prod-smart-living-hero.jpg"
              alt="Sunlit architectural living space with integrated smart home automation"
              fill
              sizes="(max-width: 1320px) 100vw, 1320px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-black/15" />

            {/* Top Floating Glass Card */}
            <div className="relative z-10 flex justify-end">
              <div className="max-w-xs bg-white/85 backdrop-blur-md rounded-2xl p-5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">01 · Audit & Select</p>
                <h3 className="text-lg font-bold text-foreground mt-1 leading-snug">
                  One partner for hardware & software
                </h3>
                <p className="text-xs text-foreground/75 mt-1.5 leading-relaxed">
                  Skip juggling five vendors. We spec laptops, printers, smart homes, and ERP together.
                </p>
              </div>
            </div>

            {/* Bottom Two Floating Glass Cards */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mt-20">
              <div className="bg-white/85 backdrop-blur-md rounded-2xl p-5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">02 · Certified Install</p>
                <h3 className="text-lg font-bold text-foreground mt-1 leading-snug">
                  Ready from day one
                </h3>
                <p className="text-xs text-foreground/75 mt-1.5 leading-relaxed">
                  Pre-imaged machines, calibrated printers, and reconciled books before handover.
                </p>
              </div>
              <div className="bg-white/85 backdrop-blur-md rounded-2xl p-5 shadow-sm">
                <p className="text-[11px] font-medium text-muted-foreground">03 · Ongoing SLA</p>
                <h3 className="text-lg font-bold text-foreground mt-1 leading-snug">
                  Quiet, reliable systems
                </h3>
                <p className="text-xs text-foreground/75 mt-1.5 leading-relaxed">
                  Local swap warranties, toner cover, and direct engineer support on call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Guided Software Selector */}
      <section className="py-12 lg:py-16 bg-surface-soft">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Enterprise Software</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                Match Oracle, SAP or Xero in 15 seconds
              </h2>
            </div>
            <Link
              href="/software"
              className="inline-flex items-center gap-1.5 text-sm font-semibold hover:opacity-70 transition-opacity"
            >
              Explore software
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <SoftwareSelector dark={false} />
        </div>
      </section>

      {/* Compact Proof Strip (Numbers First, Light Copy) */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {caseStudies.map((study, idx) => {
              const tints = ["#efeae4", "#e4edf7", "#e4efe6"]
              return (
                <div
                  key={study.id}
                  style={{ backgroundColor: tints[idx % tints.length] }}
                  className="rounded-[24px] p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <p className="text-xs font-medium text-foreground/60">{study.client}</p>
                    <p className="text-4xl font-extrabold tracking-[-0.03em] tabular-nums text-foreground mt-2">
                      {study.metric}
                    </p>
                    <p className="text-xs text-foreground/70 mt-0.5">{study.metricLabel}</p>
                  </div>
                  <p className="text-sm font-medium text-foreground leading-snug">
                    {study.headline}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
