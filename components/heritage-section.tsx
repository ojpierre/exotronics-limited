"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { processSteps, caseStudies } from "@/lib/catalog"
import { useStore } from "@/lib/cart-context"

export function HeritageSection() {
  const { openDrawer } = useStore()

  return (
    <>
      {/* 5. Smart Living Editorial Split */}
      <section className="py-20 lg:py-28 bg-background border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <figure className="m-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-muted image-outline">
                  <Image
                    src="/images/smart-living-interior.jpg"
                    alt="Modern architectural residence with recessed warm lighting and integrated smart home automation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[11px] text-muted-foreground leading-snug">
                  FIG. 02 — Whole-Residence Ecosystem installed for a 5,400 sq ft home. Lighting scenes, motorized blinds, and local NVR security operate offline.
                </figcaption>
              </figure>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Smart Living · Hybrid Package & Walkthrough
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-[1.15] tracking-[-0.015em]">
                Control lighting, climate, and security from one quiet, reliable system.
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                No tangled apps or unreliable gadgets that drop offline. We design, wire, and install integrated smart home ecosystems tailored to your floor plan, built to work automatically even when you are not thinking about them.
              </p>
              <ul className="space-y-2.5 text-sm text-foreground pt-1">
                {[
                  "Local hardwired controllers keep working if Wi-Fi fails",
                  "Encrypted 4K PoE cameras stored privately on your own drive",
                  "Engraved brushed-metal wall keypads matched to your interiors",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 stroke-[1.75] text-accent mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/smart-living"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-[2px] bg-primary text-primary-foreground text-sm font-medium hover:bg-accent btn-press"
                >
                  Explore Automation Kits
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </Link>
                <Link
                  href="/smart-living#walkthrough"
                  className="inline-flex items-center h-11 px-4 rounded-[2px] border border-border text-sm font-medium hover:bg-muted transition-colors"
                >
                  Book a Home Walkthrough
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. The "Done-For-You" Installation Process (3 Steps) */}
      <section className="py-20 lg:py-28 bg-secondary border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-3">
              Done-For-You Installation Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em]">
              Three steps from specification to running hardware and live books.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border rounded-[4px] overflow-hidden">
            {processSteps.map((step) => (
              <div key={step.number} className="bg-card p-8 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-baseline justify-between font-mono text-xs mb-6">
                    <span className="text-accent font-semibold">STEP {step.number}</span>
                    <span className="text-muted-foreground uppercase tracking-[0.08em]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                    {step.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-border">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground block">
                    Handover Artifact
                  </span>
                  <span className="text-sm font-medium text-foreground mt-0.5 block">
                    {step.deliverable}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Social Proof / Case Studies (Specific Numbers) */}
      <section className="py-20 lg:py-28 bg-background border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-3">
                Client Outcomes · Audited Numbers
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em]">
                Specific results measured after installation.
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent transition-colors shrink-0"
            >
              Read certifications & track record
              <ArrowRight className="h-4 w-4 stroke-[1.5]" />
            </Link>
          </div>

          <div className="border-t border-border">
            {caseStudies.map((study) => (
              <article
                key={study.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-9 border-b border-border items-start"
              >
                <div className="lg:col-span-3">
                  <h3 className="text-base font-semibold text-foreground">{study.client}</h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground mt-1">
                    {study.sector} · {study.location}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {study.scope.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 bg-secondary text-foreground rounded-[2px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-serif text-2xl font-normal leading-[1.28] text-foreground">
                    {study.headline}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                    {study.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 grid grid-cols-2 gap-6 lg:pl-6 lg:border-l border-border">
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-foreground">
                      {study.metric}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{study.metricLabel}</p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-accent">
                      {study.secondaryMetric}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{study.secondaryLabel}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Trust & About Us Section */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                About Exotronics Limited
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.015em]">
                Why companies call Exotronics when they outgrow off-the-shelf tech.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed max-w-[60ch]">
                Most vendors drop a box at your door and disappear. We stay until your team is up and running. Whether you are outfitting an executive suite with laptops, migrating ten years of books to Xero, or deploying SAP across multiple branches, you get one accountable partner for both the hardware and the software.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openDrawer("quotes")}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover btn-press"
                >
                  Talk to a Technical Specialist
                </button>
                <Link
                  href="/solutions"
                  className="inline-flex items-center h-11 px-5 rounded-[2px] border border-border text-sm font-medium hover:bg-muted transition-colors"
                >
                  Read Our Installation SLA
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="m-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-muted image-outline">
                  <Image
                    src="/images/installation-technician.jpg"
                    alt="Structured network server rack cabling installed by Exotronics technicians"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[11px] text-muted-foreground leading-snug">
                  FIG. 03 — Every commercial deployment ships with labeled rack cabling, tested UPS failover, and documented admin credentials.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
