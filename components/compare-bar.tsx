"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowLeftRight, Plus } from "lucide-react"
import { useStore } from "@/lib/cart-context"
import { getHardwareById, type HardwareProduct } from "@/lib/catalog"
import { toast } from "sonner"

export function CompareBar() {
  const {
    compareIds,
    toggleCompare,
    clearCompare,
    isCompareOpen,
    setCompareOpen,
    addItem,
    openDrawer,
  } = useStore()

  const selected = compareIds
    .map((id) => getHardwareById(id))
    .filter((item): item is HardwareProduct => Boolean(item))

  const handleAdd = (item: HardwareProduct) => {
    addItem({
      id: item.id,
      sku: item.sku,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
      selectedConfig: item.configurations[0]?.label,
      selectedFinish: item.finishes[0]?.name,
      installationFee: item.installationFee,
      deliveryWindow: item.deliveryWindow,
      warranty: item.warranty,
    })
    toast.success(`${item.name} added to your bag.`)
    setCompareOpen(false)
    openDrawer("cart")
  }

  return (
    <>
      <AnimatePresence>
        {selected.length > 0 && !isCompareOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-30 bg-surface-dark text-surface-dark-foreground border border-surface-dark-border rounded-[4px] px-4 py-3 flex items-center justify-between gap-4"
            style={{ boxShadow: "var(--shadow-elevated)" }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <ArrowLeftRight className="h-4 w-4 stroke-[1.5] text-accent shrink-0" />
              <span className="text-sm font-medium whitespace-nowrap tabular-nums">
                {selected.length} {selected.length === 1 ? "model" : "models"} selected
              </span>
              <div className="hidden sm:flex items-center gap-1.5">
                {selected.map((p) => (
                  <span
                    key={p.id}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-surface-dark-elevated text-xs text-surface-dark-foreground"
                  >
                    {p.name}
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.id)}
                      aria-label={`Remove ${p.name} from compare`}
                      className="opacity-65 hover:opacity-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs text-surface-dark-muted hover:text-white px-2 py-1"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="h-8 px-3.5 rounded-[2px] bg-accent text-white text-xs font-medium hover:bg-accent-hover btn-press"
              >
                Compare Specs
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCompareOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setCompareOpen(false)}
              className="absolute inset-0 bg-foreground/55 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label="Side-by-side hardware comparison"
              className="relative w-full max-w-5xl max-h-[88vh] bg-card text-foreground border border-border rounded-[4px] flex flex-col overflow-hidden"
              style={{ boxShadow: "var(--shadow-elevated)" }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    Side-by-Side Specification Ledger
                  </p>
                  <h2 className="font-serif text-2xl font-medium">Hardware Comparison</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  aria-label="Close comparison"
                  className="p-2 -mr-2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5 stroke-[1.5]" />
                </button>
              </div>

              <div className="overflow-auto p-6">
                <table className="w-full min-w-[600px] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th className="w-44 text-left align-bottom pb-4 pr-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground border-b border-border">
                        Specification
                      </th>
                      {selected.map((item) => (
                        <th key={item.id} className="text-left align-top pb-4 px-4 border-b border-border">
                          <div className="relative h-28 w-full rounded-[2px] overflow-hidden bg-muted mb-3 image-outline">
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="260px"
                              className="object-cover"
                            />
                          </div>
                          <Link
                            href={`/product/${item.id}`}
                            onClick={() => setCompareOpen(false)}
                            className="font-serif text-lg font-medium hover:text-accent transition-colors"
                          >
                            {item.name}
                          </Link>
                          <p className="font-mono text-sm tabular-nums text-foreground mt-0.5">
                            ${item.price.toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2 mt-3">
                            <button
                              type="button"
                              onClick={() => handleAdd(item)}
                              className="inline-flex items-center gap-1 h-8 px-3 rounded-[2px] bg-accent text-white text-xs font-medium hover:bg-accent-hover btn-press"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              Add to Cart
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleCompare(item.id)}
                              className="text-xs text-muted-foreground hover:text-foreground"
                            >
                              Remove
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["SKU", (p: HardwareProduct) => p.sku],
                      ["Category", (p: HardwareProduct) => p.subcategory],
                      ["Processor / Engine", (p: HardwareProduct) => p.compare.processorOrEngine],
                      ["Memory / Speed", (p: HardwareProduct) => p.compare.memoryOrSpeed],
                      ["Storage / Duty Cycle", (p: HardwareProduct) => p.compare.storageOrDutyCycle],
                      ["Display / Format", (p: HardwareProduct) => p.compare.displayOrFormat],
                      ["Weight / Footprint", (p: HardwareProduct) => p.compare.weightOrFootprint],
                      ["Warranty & SLA", (p: HardwareProduct) => p.compare.warrantyTerm],
                      ["Delivery Window", (p: HardwareProduct) => p.deliveryWindow],
                      ["Optional Setup Fee", (p: HardwareProduct) => `$${p.installationFee}`],
                    ].map(([label, getter]) => (
                      <tr key={label as string} className="border-b border-border last:border-b-0">
                        <td className="py-3 pr-4 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                          {label as string}
                        </td>
                        {selected.map((item) => (
                          <td key={item.id} className="py-3 px-4 text-foreground tabular-nums">
                            {(getter as (p: HardwareProduct) => string)(item)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
