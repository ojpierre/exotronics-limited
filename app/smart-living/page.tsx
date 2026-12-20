import Image from "next/image"
import { Check } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { SmartLivingActions } from "@/components/smart-living-actions"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { readCatalog } from "@/lib/shop-catalog"

const kitBg = ["#efeae4", "#e4edf7", "#e4efe6"]

export default async function SmartLivingPage() {
  const { smartLivingKits } = await readCatalog()
  return (
    <SiteShell>
      <div className="pt-[74px]">
        <section className="hero-pastel-wash py-12 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-muted-foreground">Smart Living</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em] leading-[1.04]">
                Quiet, local-first smart homes.
              </h1>
              <p className="text-base text-muted-foreground max-w-md">
                Lighting, climate, locks, and private cameras — wired to work even when Wi-Fi drops.
              </p>
              <SoftwareQuoteTrigger serviceType="Smart Home Walkthrough" title="Home Walkthrough" label="Book Walkthrough" />
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-[28px] overflow-hidden shadow-lg image-outline">
                <Image src="/images/prod-smart-living-hero.jpg" alt="Smart home interior" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section id="walkthrough" className="py-14 lg:py-20 bg-background">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <h2 className="text-3xl font-bold tracking-[-0.03em] mb-8">Automation packages</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {smartLivingKits.map((kit, idx) => (
                <article key={kit.id} style={{ backgroundColor: kitBg[idx % kitBg.length] }} className="rounded-[26px] p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="relative aspect-[16/10] w-full rounded-[18px] overflow-hidden bg-white/60 mb-5">
                      <Image src={kit.image} alt={kit.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" />
                    </div>
                    <p className="text-xs font-medium text-foreground/65">{kit.coverage} · {kit.installDays}</p>
                    <h3 className="text-2xl font-bold mt-1">{kit.name}</h3>
                    <p className="mt-2 text-sm">{kit.summary}</p>
                    <p className="text-2xl font-extrabold tabular-nums mt-2">${kit.price.toLocaleString()}</p>
                    <ul className="mt-4 space-y-2 text-xs text-foreground/80">
                      {kit.includes.map((inc) => (
                        <li key={inc} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 stroke-[2.2] shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <SmartLivingActions kit={kit} />
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
