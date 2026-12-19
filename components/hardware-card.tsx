"use client"

import Image from "next/image"
import Link from "next/link"
import { Plus, Check } from "lucide-react"
import { type HardwareProduct } from "@/lib/catalog"
import { useStore } from "@/lib/cart-context"
import { toast } from "sonner"

export function HardwareCard({ product }: { product: HardwareProduct }) {
  const { addItem, openDrawer, compareIds, toggleCompare } = useStore()
  const isCompared = compareIds.includes(product.id)

  const handleQuickAdd = () => {
    addItem({
      id: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      selectedConfig: product.configurations[0]?.label,
      selectedFinish: product.finishes[0]?.name,
      installationFee: product.installationFee,
      deliveryWindow: product.deliveryWindow,
      warranty: product.warranty,
    })
    toast.success(`${product.name} added to your hardware bag.`)
    openDrawer("cart")
  }

  return (
    <article className="group flex flex-col bg-card border border-border rounded-[4px] overflow-hidden transition-[border-color] duration-200 hover:border-border-strong">
      <Link href={`/product/${product.id}`} className="block p-2.5 pb-0">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-muted image-outline">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[2px] bg-background/92 text-foreground font-mono text-[10px] uppercase tracking-[0.08em] backdrop-blur-sm">
            {product.subcategory}
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-5 pt-4">
        {/* Miniature Ogilvy SKU / Delivery Meta */}
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground mb-2">
          <span>{product.sku}</span>
          <span>Ships {product.deliveryWindow}</span>
        </div>

        {/* Name & Tabular Price */}
        <div className="flex items-baseline justify-between gap-3">
          <Link href={`/product/${product.id}`} className="min-w-0">
            <h3 className="font-serif text-[21px] font-medium text-foreground leading-tight group-hover:text-accent transition-colors">
              {product.name}
            </h3>
          </Link>
          <span className="font-mono text-base font-medium tabular-nums text-foreground shrink-0">
            ${product.price.toLocaleString()}
          </span>
        </div>

        {/* 1-Line Spec-to-Benefit Summary */}
        <p className="text-sm text-muted-foreground leading-relaxed mt-2 flex-1">
          {product.summary}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 pt-4 mt-5 border-t border-border">
          <label className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground cursor-pointer select-none">
            <span
              className={`h-4 w-4 rounded-[2px] border flex items-center justify-center transition-colors ${
                isCompared
                  ? "bg-foreground border-foreground text-background"
                  : "border-border-strong bg-background"
              }`}
            >
              {isCompared && <Check className="h-3 w-3 stroke-[2]" />}
            </span>
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => toggleCompare(product.id)}
              className="sr-only"
            />
            Compare
          </label>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-[2px] bg-primary text-primary-foreground text-xs font-medium hover:bg-accent hover:text-white btn-press"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2]" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}
