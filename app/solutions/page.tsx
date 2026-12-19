import { SiteShell } from "@/components/site-shell"
import { SoftwareQuoteTrigger } from "@/components/software-quote-trigger"
import { processSteps } from "@/lib/catalog"

const faqs = [
  { q: "Can I buy hardware and request a software quote together?", a: "Yes. Both live cleanly inside the Bag & Quotes drawer without losing either." },
  { q: "Are delivery and setup fees shown before payment?", a: "Yes. Every item displays delivery window, warranty, and optional setup fee up front." },
  { q: "Will smart home systems work without internet?", a: "Yes. Keypads, lighting, and local NVR cameras run on your local rack controller." },
]

export default function SolutionsPage() {
  return (
    <SiteShell>
      <div className="pt-[74px]">
        <section className="hero-pastel-wash py-12 lg:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-4">
            <p className="text-xs font-medium text-muted-foreground">Installation & SLA</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold uppercase tracking-[-0.03em]">
              Installed & supported.
            </h1>
            <p className="text-base text-muted-foreground max-w-lg">
              One accountable partner from hardware imaging to ongoing support.
            </p>
          </div>
        </section>

        <section className="py-14 bg-background">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {processSteps.map((step, i) => {
                const bg = ["#efeae4", "#e4edf7", "#e4efe6"][i % 3]
                return (
                  <div key={step.number} style={{ backgroundColor: bg }} className="rounded-[24px] p-7 space-y-3">
                    <p className="text-xs font-semibold text-foreground/60">STEP {step.number} · {step.duration}</p>
                    <h2 className="text-2xl font-bold">{step.title}</h2>
                    <p className="text-sm text-foreground/75 leading-relaxed">{step.description}</p>
                  </div>
                )
              })}
            </div>

            <div className="max-w-2xl space-y-4">
              <h2 className="text-3xl font-bold tracking-[-0.03em]">Quick answers</h2>
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl bg-secondary p-5">
                  <h3 className="text-sm font-bold">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground mt-1.5">{faq.a}</p>
                </div>
              ))}
              <div className="pt-2">
                <SoftwareQuoteTrigger serviceType="Custom Infrastructure" title="SLA Call" label="Book an Engineer Call" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  )
}
