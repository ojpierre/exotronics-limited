import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, CheckCircle2 } from "lucide-react"
import { SiteShell } from "@/components/site-shell"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { getSoftwareBySlug, softwareSolutions } from "@/lib/catalog"

export function generateStaticParams() {
  return softwareSolutions.map((sw) => ({ slug: sw.slug }))
}

export default async function SoftwareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const sw = getSoftwareBySlug(slug)

  if (!sw) {
    notFound()
  }

  const serviceType =
    sw.slug === "xero"
      ? ("Xero Setup & Migration" as const)
      : sw.slug === "sap"
        ? ("SAP Implementation" as const)
        : ("Oracle Solutions" as const)

  return (
    <SiteShell>
      <div className="pt-[68px]">
        {/* Breadcrumb */}
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-3.5 flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.5]" />
            <Link href="/software" className="hover:text-foreground">Enterprise Software</Link>
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.5]" />
            <span className="text-foreground">{sw.name}</span>
          </div>
        </div>

        {/* Hero */}
        <section className="py-14 lg:py-20 bg-surface-dark text-surface-dark-foreground border-b border-surface-dark-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {sw.code} · {sw.tagline} · {sw.employeeRange}
                </p>
                <h1 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.1] tracking-[-0.02em] text-white">
                  {sw.headline}
                </h1>
                <p className="text-base text-surface-dark-muted leading-relaxed max-w-[60ch]">
                  {sw.overview}
                </p>
                <div className="pt-2 space-y-2.5">
                  <SoftwareQuoteTrigger serviceType={serviceType} title={`${sw.name} Scope & Quote`} />
                  <p className="text-xs text-surface-dark-muted">
                    No pushy sales calls. You will speak directly with a technical specialist.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="m-0 bg-surface-dark-elevated border border-surface-dark-border rounded-[4px] p-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] image-outline-dark">
                    <Image
                      src={sw.image}
                      alt={sw.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="pt-2.5 px-1 font-mono text-[10px] leading-relaxed text-surface-dark-muted">
                    {sw.caption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ROI Metrics Strip */}
        <section className="bg-card border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {sw.roiMetrics.map((m) => (
              <div key={m.label} className="md:border-l first:border-l-0 border-border md:pl-8 first:pl-0">
                <p className="font-mono text-3xl font-medium tabular-nums text-foreground">
                  {m.value}
                </p>
                <p className="text-sm font-semibold text-foreground mt-1">{m.label}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables & Migration */}
        <section className="py-16 lg:py-24 bg-background border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2">
                Implementation Phases · {sw.typicalTimeline}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl">What our engineers deliver before handover</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {sw.deliverables.map((d) => (
                <div key={d.phase} className="bg-card border border-border rounded-[4px] p-7">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                    {d.phase}
                  </span>
                  <h3 className="font-serif text-2xl font-medium mt-1 mb-4">{d.title}</h3>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {d.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 stroke-[1.5] text-accent mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 rounded-[4px] bg-secondary border border-border">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-foreground mb-2">
                  Data Migration Guarantee
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{sw.migrationNote}</p>
              </div>
              <div className="p-7 rounded-[4px] bg-secondary border border-border">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-foreground mb-2">
                  Staff Training & Handover
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{sw.trainingNote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Quote Bar */}
        <section className="py-16 bg-card">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {sw.startingNote}
              </p>
              <h2 className="font-serif text-3xl mt-1">
                Ready for a written {sw.name.split(" ")[0]} scope?
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <SoftwareQuoteTrigger serviceType={serviceType} title={`${sw.name} Scope & Quote`} />
              <Link
                href="/software"
                className="inline-flex items-center h-11 px-5 rounded-[2px] border border-border text-sm font-medium hover:bg-muted transition-colors"
              >
                Compare Other Systems
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
