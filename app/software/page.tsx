import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { SoftwareSelector } from "@/components/software-selector"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { softwareSolutions } from "@/lib/catalog"

export default function SoftwareHubPage() {
  return (
    <SiteShell>
      <div className="pt-[68px]">
        {/* Dark Editorial Header */}
        <section className="bg-surface-dark text-surface-dark-foreground bg-technical-grid-dark py-16 lg:py-24 border-b border-surface-dark-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-3">
                  Consultative Enterprise Software · Oracle, SAP & Xero
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] tracking-[-0.02em] text-white">
                  Good software fails when it is poorly installed. We make sure yours pays for itself.
                </h1>
                <p className="text-base text-surface-dark-muted leading-relaxed mt-5 max-w-[60ch]">
                  Enterprise licensing deserves technical engineering, not a checkout button. We audit your requirements, clean historical data, configure every workflow, and train your staff before cutover.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <SoftwareQuoteTrigger
                  serviceType="Custom Infrastructure"
                  title="Software Architecture Review"
                  label="Book a Software Consultation"
                />
                <p className="text-xs text-surface-dark-muted mt-3">
                  No pushy sales calls. You will speak directly with a technical specialist.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 3-Question Selector */}
        <section className="py-14 lg:py-20 bg-background border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <SoftwareSelector dark={false} />
          </div>
        </section>

        {/* Three Software Practice Cards */}
        <section className="py-16 lg:py-24 bg-secondary border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-8">
            {softwareSolutions.map((sw) => (
              <article
                key={sw.slug}
                className="grid grid-cols-1 lg:grid-cols-12 bg-card border border-border rounded-[4px] overflow-hidden"
              >
                <div className="lg:col-span-5 relative min-h-[260px] bg-muted image-outline">
                  <Image
                    src={sw.image}
                    alt={sw.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-3">
                      <span className="text-accent font-medium">{sw.code} · {sw.tagline}</span>
                      <span>{sw.employeeRange} · {sw.typicalTimeline}</span>
                    </div>
                    <h2 className="font-serif text-3xl font-medium text-foreground">{sw.name}</h2>
                    <p className="text-sm font-medium text-foreground mt-2">{sw.hook}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3 max-w-[62ch]">
                      {sw.overview}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
                      {sw.bottlenecksSolved.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <Check className="h-3.5 w-3.5 stroke-[2] text-accent mt-0.5 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                    <Link
                      href={`/software/${sw.slug}`}
                      className="inline-flex items-center gap-2 h-10 px-5 rounded-[2px] bg-primary text-primary-foreground text-sm font-medium hover:bg-accent btn-press"
                    >
                      View ROI & Scope
                      <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                    </Link>
                    <SoftwareQuoteTrigger
                      serviceType={
                        sw.slug === "xero"
                          ? "Xero Setup & Migration"
                          : sw.slug === "sap"
                            ? "SAP Implementation"
                            : "Oracle Solutions"
                      }
                      title={`${sw.name} Quote`}
                      label="Request Quote"
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-[2px] border border-border text-sm font-medium hover:bg-muted transition-colors"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
