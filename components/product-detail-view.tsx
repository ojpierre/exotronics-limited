"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Check, Wrench, ArrowLeftRight, Plus } from "lucide-react"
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
      priceKes: product.priceKes, installationKes: product.installationKes,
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
    toast.success(`${product.name} added to bag.`)
    openDrawer("cart")
  }

  return (
    <div className="pt-[74px]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 pt-6">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/hardware" className="hover:text-foreground">Catalog</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-[28px] overflow-hidden bg-secondary image-outline">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-3 px-2">{product.caption}</p>
          </div>

          {/* Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">
                {product.category} · {product.warranty}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-muted-foreground mt-2">{product.summary}</p>
              {product.whoItIsFor && <p className="text-sm text-muted-foreground mt-2">{product.whoItIsFor}</p>}
            </div>

            <p className="text-3xl font-bold tabular-nums">${unitPrice.toLocaleString()}</p>

            {/* Scannable Spec Benefits */}
            <ul className="space-y-2.5">
              {product.specBenefits.map((spec) => (
                <li key={spec.label} className="flex items-start gap-2.5 text-sm">
                  <span className="h-5 w-5 rounded-full bg-pastel-sage flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span>
                    <strong className="font-semibold">{spec.value}:</strong>{" "}
                    <span className="text-muted-foreground">{spec.benefit}</span>
                  </span>
                </li>
              ))}
            </ul>

            {/* Config */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap gap-2">
                {product.configurations.map((cfg, idx) => (
                  <button
                    key={cfg.label}
                    type="button"
                    onClick={() => setSelectedConfigIdx(idx)}
                    className={`h-10 px-4 rounded-full text-xs font-semibold transition-colors ${
                      selectedConfigIdx === idx
                        ? "bg-foreground text-white"
                        : "bg-secondary text-foreground hover:bg-border"
                    }`}
                  >
                    {cfg.label}{cfg.priceDelta > 0 ? ` (+$${cfg.priceDelta})` : ""}
                  </button>
                ))}
              </div>

              {product.finishes.length > 0 && (
                <div className="flex items-center gap-2.5">
                  <span className="text-xs text-muted-foreground">{selectedFinish?.name}</span>
                  {product.finishes.map((fin, idx) => (
                    <button
                      key={fin.name}
                      type="button"
                      onClick={() => setSelectedFinishIdx(idx)}
                      aria-label={fin.name}
                      className={`h-7 w-7 rounded-full border-2 ${
                        selectedFinishIdx === idx ? "border-foreground ring-2 ring-black/10" : "border-border"
                      }`}
                      style={{ backgroundColor: fin.hex }}
                    />
                  ))}
                </div>
              )}

              {product.installationFee > 0 && (
                <label className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-secondary cursor-pointer">
                  <span className="flex items-center gap-2.5 text-sm font-medium">
                    <input type="checkbox" checked={includeInstall} onChange={(e) => setIncludeInstall(e.target.checked)} className="accent-[#141416] h-4 w-4" />
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                    Add on-site setup ({product.deliveryWindow})
                  </span>
                  <span className="text-sm font-bold tabular-nums">+${product.installationFee}</span>
                </label>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                disabled={!product.inStock} onClick={handleAddToCart}
                className="flex-1 min-w-[200px] h-12 px-6 rounded-full bg-foreground text-white text-sm font-semibold hover:bg-accent-hover inline-flex items-center justify-center gap-2 btn-press"
              >
                <Plus className="h-4 w-4" />
                {product.inStock ? "Add to Bag" : "Out of stock"} / ${(unitPrice + (includeInstall ? product.installationFee : 0)).toLocaleString()}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={`h-12 px-5 rounded-full text-sm font-semibold inline-flex items-center gap-2 border transition-colors ${
                  isCompared ? "bg-foreground text-white border-foreground" : "bg-white border-border hover:bg-secondary"
                }`}
              >
                <ArrowLeftRight className="h-4 w-4" />
                {isCompared ? "Added" : "Compare"}
              </button>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="py-16 lg:py-20">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] mb-7">
            More from Exotronics
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <HardwareCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
