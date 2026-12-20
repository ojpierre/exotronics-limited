"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowLeftRight, Plus } from "lucide-react"
import { useStore } from "@/lib/cart-context"
import { type HardwareProduct } from "@/lib/catalog"
import { toast } from "sonner"

export function CompareBar() {
  const { catalog: { hardwareProducts } } = useStore()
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
    .map((id) => hardwareProducts.find(p => p.id === id))
    .filter((item): item is HardwareProduct => Boolean(item))

  const handleAdd = (item: HardwareProduct) => {
    if (!item.inStock) return toast.error("Out of stock")
    addItem({
      priceKes: item.priceKes, installationKes: item.installationKes,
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
    toast.success(`${item.name} added to bag.`)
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
            className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-30 bg-white border border-border rounded-full px-4 py-2.5 flex items-center justify-between gap-4 shadow-xl"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <ArrowLeftRight className="h-4 w-4 text-foreground shrink-0" />
              <span className="text-xs font-semibold whitespace-nowrap tabular-nums">
                {selected.length} to compare
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={clearCompare} className="text-xs text-muted-foreground hover:text-foreground px-2">
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="h-8 px-4 rounded-full bg-foreground text-white text-xs font-semibold btn-press"
              >
                Compare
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
              onClick={() => setCompareOpen(false)}
              className="absolute inset-0 bg-black/35 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              role="dialog"
              aria-modal="true"
              aria-label="Compare specs"
              className="relative w-full max-w-4xl max-h-[86vh] bg-white rounded-[28px] flex flex-col overflow-hidden shadow-2xl border border-border"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-border">
                <h2 className="text-xl font-bold">Compare Specs</h2>
                <button type="button" onClick={() => setCompareOpen(false)} aria-label="Close comparison" className="p-2 rounded-full hover:bg-secondary">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="overflow-auto p-6">
                <table className="w-full min-w-[560px] border-collapse text-sm">
                  <thead>
                    <tr>
                      <th className="w-36 text-left align-bottom pb-4 pr-4 text-xs text-muted-foreground border-b border-border">Spec</th>
                      {selected.map((item) => (
                        <th key={item.id} className="text-left align-top pb-4 px-3 border-b border-border">
                          <div className="relative h-28 w-full rounded-2xl overflow-hidden bg-secondary mb-3 image-outline">
                            <Image src={item.image} alt={item.name} fill sizes="240px" className="object-cover" />
                          </div>
                          <Link href={`/product/${item.id}`} onClick={() => setCompareOpen(false)} className="text-base font-bold hover:opacity-70">
                            {item.name}
                          </Link>
                          <p className="text-sm font-semibold tabular-nums mt-0.5">${item.price.toLocaleString()}</p>
                          <div className="flex items-center gap-2 mt-2.5">
                            <button type="button" onClick={() => handleAdd(item)} className="inline-flex items-center gap-1 h-8 px-3.5 rounded-full bg-foreground text-white text-xs font-semibold">
                              <Plus className="h-3 w-3" /> Add
                            </button>
                            <button type="button" onClick={() => toggleCompare(item.id)} className="text-xs text-muted-foreground hover:text-foreground">
                              Remove
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Engine", (p: HardwareProduct) => p.compare.processorOrEngine],
                      ["Memory / Speed", (p: HardwareProduct) => p.compare.memoryOrSpeed],
                      ["Storage / Cycle", (p: HardwareProduct) => p.compare.storageOrDutyCycle],
                      ["Display / Format", (p: HardwareProduct) => p.compare.displayOrFormat],
                      ["Weight / Size", (p: HardwareProduct) => p.compare.weightOrFootprint],
                      ["Warranty", (p: HardwareProduct) => p.compare.warrantyTerm],
                    ].map(([label, getter]) => (
                      <tr key={label as string} className="border-b border-border last:border-b-0">
                        <td className="py-3 pr-4 text-xs font-medium text-muted-foreground">{label as string}</td>
                        {selected.map((item) => (
                          <td key={item.id} className="py-3 px-3 text-sm tabular-nums">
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
