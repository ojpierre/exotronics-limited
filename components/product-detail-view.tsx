"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ChevronRight,
  Check,
  ShieldCheck,
  Truck,
  Wrench,
  ArrowLeftRight,
  Plus,
} from "lucide-react"
import { type HardwareProduct } from "@/lib/catalog"
import { useStore } from "@/lib/cart-context"
import { HardwareCard } from "./hardware-card"
import { toast } from "sonner"

export function ProductDetailView({
  product,
  related,
}: {
  product: HardwareProduct
  related: HardwareProduct[]
}) {
  const { addItem, openDrawer, compareIds, toggleCompare } = useStore()
  const [selectedConfigIdx, setSelectedConfigIdx] = useState(0)
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0)
  const [includeInstall, setIncludeInstall] = useState(false)

  const selectedConfig = product.configurations[selectedConfigIdx] ?? product.configurations[0]
  const selectedFinish = product.finishes[selectedFinishIdx] ?? product.finishes[0]
  const unitPrice = product.price + (selectedConfig?.priceDelta ?? 0)
  const isCompared = compareIds.includes(product.id)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      sku: product.sku,
      name: product.name,
      price: unitPrice,
      image: product.image,
      category: product.category,
      selectedConfig: selectedConfig?.label,
      selectedFinish: selectedFinish?.name,
      includeInstallation: includeInstall,
      installationFee: product.installationFee,
      deliveryWindow: product.deliveryWindow,
      warranty: product.warranty,
    })
    toast.success(`${product.name} added to your hardware bag.`)
    openDrawer("cart")
  }

  return (
    <div className="pt-[68px]">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 py-3.5 flex items-center gap-2 text-xs text-muted-foreground font-mono">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 stroke-[1.5]" />
          <Link href="/hardware" className="hover:text-foreground">Hardware</Link>
          <ChevronRight className="h-3.5 w-3.5 stroke-[1.5]" />
          <Link href={`/hardware?category=${product.category}`} className="hover:text-foreground">
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 stroke-[1.5]" />
          <span className="text-foreground truncate">{product.name}</span>
        </div>
      </div>

      {/* Main PDP Split */}
      <section className="py-12 lg:py-16 bg-background border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Studio Photograph + Ogilvy Caption */}
            <div className="lg:col-span-6 lg:sticky lg:top-[96px]">
              <figure className="m-0 bg-card border border-border rounded-[4px] p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-muted image-outline">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="pt-3 px-1 font-mono text-[11px] leading-relaxed text-muted-foreground">
                  {product.caption}
                </figcaption>
              </figure>

              {/* Spec Summary Strip */}
              <div className="grid grid-cols-3 gap-px bg-border border border-border rounded-[4px] overflow-hidden mt-4">
                <div className="bg-card p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    SKU
                  </span>
                  <span className="block font-mono text-xs font-medium mt-0.5">{product.sku}</span>
                </div>
                <div className="bg-card p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    Delivery
                  </span>
                  <span className="block font-mono text-xs font-medium mt-0.5">{product.deliveryWindow}</span>
                </div>
                <div className="bg-card p-3.5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                    SLA Tier
                  </span>
                  <span className="block font-mono text-xs font-medium mt-0.5">{product.slaTier}</span>
                </div>
              </div>
            </div>

            {/* Right: Ogilvy PDP Copy Formula */}
            <div className="lg:col-span-6 space-y-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent mb-2.5">
                  {product.subcategory} · {product.inStock ? "In Stock for Dispatch" : "Made to Order"}
                </p>
                {/* 1. Fact-Led Headline */}
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.12] tracking-[-0.015em] text-foreground">
                  {product.headline}
                </h1>
                {/* 2. Who It Is For */}
                <p className="text-base text-muted-foreground leading-relaxed mt-4 max-w-[60ch]">
                  {product.whoItIsFor}
                </p>
              </div>

              <div className="flex items-baseline gap-4 pb-6 border-b border-border">
                <span className="font-mono text-3xl font-medium tabular-nums text-foreground">
                  ${unitPrice.toLocaleString()}
                </span>
                <span className="text-xs text-muted-foreground">
                  Before tax · {product.warranty} included
                </span>
              </div>

              {/* 3. Scannable Spec-to-Benefit Bullets */}
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground mb-3.5">
                  What each specification does for your team
                </h2>
                <ul className="space-y-3">
                  {product.specBenefits.map((spec) => (
                    <li
                      key={spec.label}
                      className="flex items-start gap-3 p-3.5 rounded-[4px] bg-card border border-border"
                    >
                      <Check className="h-4 w-4 stroke-[2] text-accent mt-0.5 shrink-0" />
                      <div className="text-sm leading-relaxed">
                        <strong className="font-semibold text-foreground">{spec.value}:</strong>{" "}
                        <span className="text-muted-foreground">{spec.benefit}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Configuration Picker */}
              <div className="space-y-5 pt-2">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground mb-2.5">
                    Configuration
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {product.configurations.map((cfg, idx) => (
                      <button
                        key={cfg.label}
                        type="button"
                        onClick={() => setSelectedConfigIdx(idx)}
                        className={`flex items-center justify-between px-4 py-3 rounded-[2px] border text-sm transition-colors ${
                          selectedConfigIdx === idx
                            ? "border-accent bg-accent/6 text-foreground font-medium"
                            : "border-border bg-card text-foreground hover:border-border-strong"
                        }`}
                      >
                        <span>{cfg.label}</span>
                        <span className="font-mono text-xs tabular-nums text-muted-foreground">
                          {cfg.priceDelta === 0 ? "Included" : `+$${cfg.priceDelta.toLocaleString()}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {product.finishes.length > 0 && (
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.1em] text-muted-foreground mb-2.5">
                      Finish: <span className="text-foreground">{selectedFinish?.name}</span>
                    </p>
                    <div className="flex items-center gap-2.5">
                      {product.finishes.map((fin, idx) => (
                        <button
                          key={fin.name}
                          type="button"
                          onClick={() => setSelectedFinishIdx(idx)}
                          aria-label={fin.name}
                          className={`h-8 w-8 rounded-full border-2 transition-colors ${
                            selectedFinishIdx === idx ? "border-accent ring-2 ring-accent/25" : "border-border"
                          }`}
                          style={{ backgroundColor: fin.hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Transparent Optional On-Site Installation Toggle */}
                <label className="flex items-start justify-between gap-4 p-4 rounded-[4px] bg-secondary border border-border cursor-pointer hover:border-border-strong transition-colors">
                  <span className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={includeInstall}
                      onChange={(e) => setIncludeInstall(e.target.checked)}
                      className="accent-[#c84b1c] mt-1 h-4 w-4 shrink-0"
                    />
                    <span className="text-sm">
                      <span className="font-medium text-foreground flex items-center gap-1.5">
                        <Wrench className="h-3.5 w-3.5 stroke-[1.5]" />
                        Add certified on-site setup
                      </span>
                      <span className="block text-xs text-muted-foreground mt-0.5">
                        {product.installationLabel}
                      </span>
                    </span>
                  </span>
                  <span className="font-mono text-sm font-medium tabular-nums shrink-0">
                    +${product.installationFee}
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 h-12 px-6 rounded-[2px] bg-accent text-white text-sm font-medium hover:bg-accent-hover flex items-center justify-center gap-2 btn-press"
                >
                  <Plus className="h-4 w-4 stroke-[2]" />
                  Add to Cart · ${(unitPrice + (includeInstall ? product.installationFee : 0)).toLocaleString()}
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(product.id)}
                  className={`h-12 px-5 rounded-[2px] border text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors btn-press ${
                    isCompared
                      ? "bg-foreground text-background border-foreground"
                      : "border-border bg-card text-foreground hover:border-border-strong"
                  }`}
                >
                  <ArrowLeftRight className="h-4 w-4 stroke-[1.5]" />
                  {isCompared ? "In Compare" : "Compare Specs"}
                </button>
              </div>

              {/* 4. Risk Reversal / Installation Note */}
              <div className="p-5 rounded-[4px] bg-card border border-border space-y-2.5">
                <p className="text-sm text-foreground leading-relaxed">
                  {product.riskReversal}
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 border-t border-border text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 stroke-[1.5] text-accent" />
                    {product.warranty}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5 stroke-[1.5] text-accent" />
                    Dispatches in {product.deliveryWindow}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Spec Ledger Table */}
      <section className="py-14 bg-secondary border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <h2 className="font-serif text-2xl sm:text-3xl mb-6">Technical Specification Ledger</h2>
          <div className="bg-card border border-border rounded-[4px] overflow-hidden">
            <table className="w-full border-collapse text-sm">
              <tbody>
                {[
                  ["Processor / Engine", product.compare.processorOrEngine],
                  ["Memory / Throughput", product.compare.memoryOrSpeed],
                  ["Storage / Monthly Duty Cycle", product.compare.storageOrDutyCycle],
                  ["Display / Media Format", product.compare.displayOrFormat],
                  ["Weight / Dimensions", product.compare.weightOrFootprint],
                  ["Warranty Coverage", product.compare.warrantyTerm],
                  ["SLA Replacement Tier", product.slaTier],
                ].map(([label, val]) => (
                  <tr key={label} className="border-b border-border last:border-b-0">
                    <th className="w-1/3 sm:w-72 text-left px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground bg-background/60">
                      {label}
                    </th>
                    <td className="px-5 py-3.5 text-foreground tabular-nums">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related Hardware */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-serif text-3xl">Pair with compatible hardware</h2>
            <Link href="/hardware" className="text-sm font-medium hover:text-accent">
              View all hardware
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <HardwareCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
