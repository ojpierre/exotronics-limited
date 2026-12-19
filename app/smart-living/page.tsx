import Image from "next/image"
import { Check } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { SmartLivingActions } from "@/components/smart-living-actions"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { smartLivingKits } from "@/lib/catalog"

export default function SmartLivingPage() {
  return (
    <SiteShell>
      <div className="pt-[68px]">
        {/* Editorial Hero */}
        <section className="py-14 lg:py-20 bg-secondary border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Smart Living Ecosystems · Packages + Walkthrough
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-[-0.02em]">
                  Control lighting, climate, and security from one quiet, reliable system.
                </h1>
                <p className="text-base text-muted-foreground leading-relaxed max-w-[58ch]">
                  No tangled apps or fragile wireless gadgets that drop offline. Exotronics wires, commissions, and maintains local-first smart home systems designed around your actual floor plan.
                </p>
                <div className="pt-2">
                  <SoftwareQuoteTrigger
                    serviceType="Smart Home Walkthrough"
                    title="Residential Architectural Walkthrough"
                    label="Book a Home Walkthrough"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                <figure className="m-0 bg-card border border-border rounded-[4px] p-2.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] image-outline">
                    <Image
                      src="/images/smart-living-interior.jpg"
                      alt="Integrated architectural smart lighting residence at dusk"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="pt-2.5 px-1 font-mono text-[11px] text-muted-foreground">
                    Local DIN-rail automation keeps lights, shades, and security recordings running without mandatory monthly cloud subscriptions.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Automation Kits */}
        <section className="py-16 lg:py-24 bg-background border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2">
                Pre-Engineered Automation Packages
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Transparent kit pricing, verified on-site before wiring.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {smartLivingKits.map((kit) => (
                <article
                  key={kit.id}
                  className="bg-card border border-border rounded-[4px] p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground mb-3">
                      <span className="text-accent">{kit.sku} · {kit.category}</span>
                      <span>{kit.coverage}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-foreground">{kit.name}</h3>
                    <p className="font-mono text-2xl font-medium tabular-nums text-foreground mt-2">
                      ${kit.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                      {kit.headline}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-sm text-foreground">
                      {kit.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 stroke-[2] text-accent mt-0.5 shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-muted-foreground mt-5 pt-4 border-t border-border">
                      {kit.wiringNote}
                    </p>
                  </div>
                  <SmartLivingActions kit={kit} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Walkthrough Section */}
        <section id="walkthrough" className="py-16 lg:py-24 bg-card">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2">
                Architectural Site Review
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">
                Building or renovating? Send us the floor plan before walls close.
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mt-4">
                Running shielded Cat6 cabling, neutral wires, and blind power feeds during framing costs a fraction of retrofitting finished plaster. Our systems engineer joins your electrician or architect for one structured walkthrough and delivers a marked wiring schedule.
              </p>
              <div className="mt-7 space-y-2.5">
                <SoftwareQuoteTrigger
                  serviceType="Smart Home Walkthrough"
                  title="Floor Plan & Wiring Schedule Review"
                  label="Schedule Walkthrough Within 24 Hours"
                />
                <p className="text-xs text-muted-foreground">
                  No pushy sales calls. You will speak directly with a technical specialist.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
