import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { SoftwareSelector } from "@/components/software-selector"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { softwareSolutions } from "@/lib/catalog"

const cardTints = ["#e4edf7", "#efe4f4", "#efeae4"]

export default function SoftwareHubPage() {
  return (
    <SiteShell>
      <div className="pt-[74px]">
        <section className="hero-pastel-wash py-12 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">Enterprise Software</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em]">
                Oracle, SAP & Xero
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-3 max-w-lg">
                Licensed, migrated, installed, and trained by certified engineers.
              </p>
            </div>
            <SoftwareQuoteTrigger serviceType="Custom Infrastructure" title="Software Architecture Review" label="Book consultation" />
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-12">
            <SoftwareSelector />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {softwareSolutions.map((sw, i) => (
                <article
                  key={sw.slug}
                  style={{ backgroundColor: cardTints[i % cardTints.length] }}
                  className="rounded-[26px] p-6 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-white/60 mb-5">
                      <Image src={sw.image} alt={sw.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                    </div>
                    <p className="text-xs font-medium text-foreground/65">{sw.employeeRange} · {sw.typicalTimeline}</p>
                    <h2 className="text-2xl font-bold mt-1">{sw.name}</h2>
                    <p className="text-sm text-foreground/75 mt-2">{sw.hook}</p>
                    <ul className="mt-4 space-y-1.5 text-xs text-foreground/80">
                      {sw.bottlenecksSolved.slice(0, 3).map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 stroke-[2.2] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center gap-2.5 pt-2">
                    <Link
                      href={`/software/${sw.slug}`}
                      className="inline-flex h-10 px-5 items-center gap-1.5 rounded-full bg-foreground text-white text-xs font-semibold hover:bg-accent-hover"
                    >
                      Scope & ROI
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <SoftwareQuoteTrigger
                      serviceType={
                        sw.slug === "xero" ? "Xero Setup & Migration" : sw.slug === "sap" ? "SAP Implementation" : "Oracle Solutions"
                      }
                      title={`${sw.name} Quote`}
                      label="Quote"
                      className="inline-flex h-10 px-4 items-center rounded-full bg-white text-foreground text-xs font-semibold hover:bg-secondary"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
