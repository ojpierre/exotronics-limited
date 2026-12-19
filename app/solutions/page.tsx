import Image from "next/image"
import { SiteShell } from "@/components/site-shell"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { processSteps } from "@/lib/catalog"

const slaMatrix = [
  {
    tier: "Standard Hardware Warranty",
    included: "Included on all direct orders",
    response: "48-hour bench diagnosis",
    coverage: "Manufacturer + local swap handling, firmware updates prior to ship.",
  },
  {
    tier: "Business On-Site SLA",
    included: "Optional add-on per unit",
    response: "Next-business-day engineer",
    coverage: "Loaner laptop/printer dispatch, toner monitoring, quarterly printhead check.",
  },
  {
    tier: "Enterprise Software Hypercare",
    included: "Included with Oracle / SAP / Xero",
    response: "4-hour critical response",
    coverage: "Month-end close standby, user onboarding, patch testing & backup drills.",
  },
]

const faqs = [
  {
    q: "Can we buy laptops online and request a Xero or SAP quote at the same time?",
    a: "Yes. Our hybrid drawer saves your hardware items and your software quote brief separately without clearing either one. Hardware goes straight to checkout while an engineer responds to your quote brief within 24 hours.",
  },
  {
    q: "Are delivery timelines and installation fees shown before payment?",
    a: "Always. Each product page and checkout summary itemizes hardware price, delivery window, local warranty terms, and optional on-site setup before you enter payment details.",
  },
  {
    q: "Do you migrate historical records from QuickBooks, Sage, Excel, or Tally?",
    a: "Yes. We run opening-balance audits and trial migrations first so your comparative profit-and-loss and balance sheet reconcile before switching off your legacy system.",
  },
  {
    q: "Will our smart home stop working if internet service goes down?",
    a: "No. Our lighting keypads, climate schedules, and PoE security NVR recorders operate locally inside your home rack. Internet is needed only for remote alerts when you travel.",
  },
]

export default function SolutionsPage() {
  return (
    <SiteShell>
      <div className="pt-[68px]">
        <section className="py-14 lg:py-20 bg-secondary border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Solutions, Installation & SLA Guarantee
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] tracking-[-0.02em]">
                  Installed, tested, and supported under one written SLA.
                </h1>
                <p className="text-base text-muted-foreground leading-relaxed max-w-[58ch]">
                  Buying reliable hardware only solves half the problem. Our in-house technicians image devices, cable server racks, calibrate plotters, and stand behind every cutover with measured response times.
                </p>
              </div>
              <div className="lg:col-span-6">
                <figure className="m-0 bg-card border border-border rounded-[4px] p-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] image-outline">
                    <Image
                      src="/images/installation-technician.jpg"
                      alt="Structured rack cabling installed by Exotronics Limited"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="pt-2.5 px-1 font-mono text-[11px] text-muted-foreground">
                    Standard Exotronics handover includes port maps, asset tags, verified UPS runtime logs, and local warranty contacts.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Step Delivery */}
        <section className="py-16 bg-background border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-serif text-3xl mb-8">Commissioning Workflow</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {processSteps.map((step) => (
                <div key={step.number} className="bg-card border border-border rounded-[4px] p-7">
                  <p className="font-mono text-xs text-accent mb-3">
                    STEP {step.number} · {step.duration}
                  </p>
                  <h3 className="font-serif text-2xl font-medium">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-2.5">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLA Matrix */}
        <section className="py-16 bg-secondary border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <h2 className="font-serif text-3xl mb-8">Installation Guarantee & SLA Tiers</h2>
            <div className="bg-card border border-border rounded-[4px] overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-background/60">
                    <th className="text-left px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      Support Tier
                    </th>
                    <th className="text-left px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      Availability
                    </th>
                    <th className="text-left px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      Response Window
                    </th>
                    <th className="text-left px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      Included Scope
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {slaMatrix.map((row) => (
                    <tr key={row.tier} className="border-b border-border last:border-b-0">
                      <td className="px-5 py-4 font-medium text-foreground">{row.tier}</td>
                      <td className="px-5 py-4 text-muted-foreground">{row.included}</td>
                      <td className="px-5 py-4 font-mono text-xs text-accent">{row.response}</td>
                      <td className="px-5 py-4 text-muted-foreground">{row.coverage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16 lg:py-24 bg-background border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2">
                  Frequently Asked Questions
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl">Straight answers before you order</h2>
              </div>
              <div className="border-t border-border">
                {faqs.map((faq) => (
                  <div key={faq.q} className="py-6 border-b border-border">
                    <h3 className="text-base font-semibold text-foreground">{faq.q}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mt-2">{faq.a}</p>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <SoftwareQuoteTrigger
                  serviceType="Custom Infrastructure"
                  title="Custom SLA & Showroom Visit"
                  label="Book an Engineer Call"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
