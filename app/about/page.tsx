import Image from "next/image"
import { SiteShell } from "@/components/site-shell"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { caseStudies, partnerTrustItems } from "@/lib/catalog"

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="pt-[74px]">
        <section className="hero-pastel-wash py-12 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-muted-foreground">About Exotronics</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em] leading-[1.04]">
                Built for teams that outgrow box-droppers.
              </h1>
              <p className="text-base text-muted-foreground max-w-md">
                Most vendors drop a box and disappear. We configure, install, migrate, and support both your hardware and software.
              </p>
              <SoftwareQuoteTrigger serviceType="Custom Infrastructure" title="Executive Briefing" label="Talk to an Engineer" />
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-[28px] overflow-hidden shadow-lg image-outline">
                <Image src="/images/prod-smart-living-hero.jpg" alt="Exotronics workspace & living showcase" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-12">
            <div className="flex flex-wrap gap-3">
              {partnerTrustItems.map((p) => (
                <span key={p.label} className="px-4 py-2 rounded-full bg-secondary text-sm font-semibold">
                  {p.label}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {caseStudies.map((study, idx) => {
                const bg = ["#efeae4", "#e4edf7", "#e4efe6"][idx % 3]
                return (
                  <div key={study.id} style={{ backgroundColor: bg }} className="rounded-[24px] p-7 space-y-3">
                    <p className="text-xs font-medium text-foreground/65">{study.client}</p>
                    <p className="text-4xl font-extrabold tabular-nums">{study.metric}</p>
                    <p className="text-sm font-semibold leading-snug">{study.headline}</p>
                    <p className="text-xs text-foreground/70">{study.summary}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
