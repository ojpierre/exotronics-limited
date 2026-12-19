import Image from "next/image"
import { SiteShell } from "@/components/site-shell"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { caseStudies, partnerTrustItems } from "@/lib/catalog"

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="pt-[68px]">
        <section className="py-16 lg:py-24 bg-background border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  About Exotronics Limited
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-[-0.02em]">
                  Why companies call Exotronics when they outgrow off-the-shelf tech.
                </h1>
                <p className="text-base text-muted-foreground leading-relaxed max-w-[60ch]">
                  Most vendors drop a box at your door and disappear. We stay until your team is up and running. Whether you are outfitting an executive suite with laptops, migrating ten years of books to Xero, or deploying SAP across multiple branches, you get one accountable partner for both the hardware and the software.
                </p>
                <div className="pt-2">
                  <SoftwareQuoteTrigger
                    serviceType="Custom Infrastructure"
                    title="Executive Briefing with Exotronics"
                    label="Talk to an Engineer"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                <figure className="m-0 bg-card border border-border rounded-[4px] p-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] image-outline">
                    <Image
                      src="/images/precision-hardware.png"
                      alt="Precision hardware inspection bench at Exotronics Limited"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="pt-2.5 px-1 font-mono text-[11px] text-muted-foreground">
                    Every commercial workstation and printer passes pre-delivery diagnostics on our test bench before leaving for your office.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Partner Certifications */}
        <section className="py-12 bg-card border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {partnerTrustItems.map((p) => (
              <div key={p.label} className="border-l border-border first:border-l-0 pl-5 first:pl-0">
                <p className="font-serif text-xl font-medium text-foreground">{p.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{p.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Client Proof */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-serif text-3xl sm:text-4xl mb-10">Documented Client Outcomes</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {caseStudies.map((study) => (
                <article key={study.id} className="bg-card border border-border rounded-[4px] p-7 flex flex-col justify-between gap-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                      {study.sector}
                    </p>
                    <h3 className="font-serif text-xl font-medium mt-1.5 leading-snug">
                      {study.client}
                    </h3>
                    <p className="text-sm text-foreground font-medium mt-3 leading-snug">
                      {study.headline}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">
                      {study.summary}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div>
                      <p className="font-mono text-2xl font-medium tabular-nums">{study.metric}</p>
                      <p className="text-xs text-muted-foreground">{study.metricLabel}</p>
                    </div>
                    <div>
                      <p className="font-mono text-2xl font-medium tabular-nums text-accent">{study.secondaryMetric}</p>
                      <p className="text-xs text-muted-foreground">{study.secondaryLabel}</p>
                    </div>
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
