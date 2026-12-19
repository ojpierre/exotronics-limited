import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, Check } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { getSoftwareBySlug, softwareSolutions } from "@/lib/catalog"

export function generateStaticParams() {
  return softwareSolutions.map((sw) => ({ slug: sw.slug }))
}

export default async function SoftwareDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const sw = getSoftwareBySlug(slug)
  if (!sw) notFound()

  const serviceType =
    sw.slug === "xero"
      ? ("Xero Setup & Migration" as const)
      : sw.slug === "sap"
        ? ("SAP Implementation" as const)
        : ("Oracle Solutions" as const)

  return (
    <SiteShell>
      <div className="pt-[74px]">
        <section className="hero-pastel-wash py-12 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
              <Link href="/" className="hover:text-foreground">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/software" className="hover:text-foreground">Software</Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-foreground font-medium">{sw.name}</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-medium text-muted-foreground">{sw.employeeRange} · {sw.typicalTimeline}</p>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-tight">
                  {sw.name}
                </h1>
                <p className="text-base text-muted-foreground leading-relaxed">{sw.overview}</p>
                <SoftwareQuoteTrigger serviceType={serviceType} title={`${sw.name} Quote`} />
              </div>
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] w-full rounded-[28px] overflow-hidden shadow-lg image-outline">
                  <Image src={sw.image} alt={sw.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16 bg-background">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {sw.roiMetrics.map((m, i) => {
                const bg = ["#efeae4", "#e4edf7", "#e4efe6"][i % 3]
                return (
                  <div key={m.label} style={{ backgroundColor: bg }} className="rounded-[24px] p-7">
                    <p className="text-4xl font-extrabold tabular-nums">{m.value}</p>
                    <p className="text-sm font-bold mt-1">{m.label}</p>
                    <p className="text-xs text-foreground/70 mt-1">{m.detail}</p>
                  </div>
                )
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {sw.deliverables.map((d) => (
                <div key={d.phase} className="rounded-[24px] bg-secondary p-6 space-y-3">
                  <p className="text-xs font-semibold text-muted-foreground">{d.phase}</p>
                  <h2 className="text-xl font-bold">{d.title}</h2>
                  <ul className="space-y-2 text-sm text-foreground/80">
                    {d.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 stroke-[2.2] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
