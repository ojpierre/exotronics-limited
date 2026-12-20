"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeftRight, Plus } from "lucide-react"
import { type HardwareProduct } from "@/lib/catalog"
import { useStore } from "@/lib/cart-context"
import { toast } from "sonner"

export function HardwareCard({ product }: { product: HardwareProduct }) {
  const { addItem, openDrawer, compareIds, toggleCompare } = useStore()
  const isCompared = compareIds.includes(product.id)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      priceKes: product.priceKes, installationKes: product.installationKes,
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
    toast.success(`${product.name} added to bag.`)
    openDrawer("cart")
  }

  return (
    <article className="group flex flex-col">
      {/* Clean Soft-Rounded Product Image Frame */}
      <div className="relative aspect-[4/3] w-full rounded-[22px] overflow-hidden bg-secondary image-outline">
        <Link href={`/product/${product.id}`} className="block relative w-full h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Minimal Floating Quick-Add Pill */}
        <button
          type="button"
          disabled={!product.inStock} onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-3 right-3 h-9 px-3.5 rounded-full bg-white/95 backdrop-blur-sm text-foreground text-xs font-semibold shadow-sm inline-flex items-center gap-1 hover:bg-foreground hover:text-white transition-colors btn-press"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.2]" />
          Add
        </button>
      </div>

      {/* Ultra-Clean Metadata matching Reference */}
      <div className="pt-3.5 px-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/product/${product.id}`} className="min-w-0">
            <h3 className="text-[15px] font-semibold text-foreground leading-snug truncate group-hover:opacity-75 transition-opacity">
              {product.name}
            </h3>
          </Link>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={isCompared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
            title="Compare specs"
            className={`p-1 -mr-1 rounded-full transition-colors shrink-0 ${
              isCompared
                ? "bg-foreground text-white"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5 stroke-[1.75]" />
          </button>
        </div>

        <p className="text-xs text-muted-foreground truncate">{product.shortTag}</p>

        <div className="flex items-center justify-between pt-1">
          <span className="text-[15px] font-bold tabular-nums text-foreground">
            {!product.inStock && "Sold out / "}${product.price.toLocaleString()}
          </span>
          <div className="flex items-center gap-1.5" aria-label="Available finishes">
            {product.finishes.map((fin) => (
              <span
                key={fin.name}
                title={fin.name}
                className="h-3 w-3 rounded-full border border-black/15"
                style={{ backgroundColor: fin.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
