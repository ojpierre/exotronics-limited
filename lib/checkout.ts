import { z } from "zod"
import type { HardwareProduct, SmartLivingKit } from "./catalog"

/** Safaricom's ceiling for one M-Pesa payment: a larger STK push would reserve stock and then fail. */
export const MPESA_MAX_KES = 250_000
export class OverLimitError extends Error {}

export const checkoutSchema = z.object({
  key: z.string().uuid(),
  name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(255).toLowerCase(),
  phone: z.string().trim().regex(/^(?:\+?254|0)[17]\d{8}$/),
  address: z.string().trim().min(5).max(500),
  items: z.array(z.object({
    id: z.string().min(1).max(255), sku: z.string().min(1).max(255),
    selectedConfig: z.string().max(255).optional(),
    selectedFinish: z.string().max(255).optional(),
    includeInstallation: z.boolean().optional(),
    quantity: z.number().int().min(1).max(99),
    // Whole-shilling amounts the shopper confirmed; re-checked against the catalog.
    price: z.number().int().positive(),
    installationFee: z.number().int().nonnegative().optional(),
  })).min(1).max(50),
  total: z.number().int().positive().max(2147483647),
})

export function priceOrder(input: z.infer<typeof checkoutSchema>, catalog: {
  hardwareProducts: HardwareProduct[]; smartLivingKits: SmartLivingKit[]; shipping: number | null
}) {
  if (catalog.shipping === null) throw new Error("Shipping unavailable")
  let total = catalog.shipping
  const lines = input.items.map(item => {
    const product = [...catalog.hardwareProducts,...catalog.smartLivingKits].find(p => p.id === item.id)
    if (!product?.inStock || product.priceKes === undefined || product.sku !== item.sku || product.priceKes !== item.price)
      throw new Error("Product changed")
    const config = "coverage" in product ? item.selectedConfig === product.coverage :
      product.configurations.length ? product.configurations.some(c => c.available && c.priceDelta === 0 && c.label === item.selectedConfig) : !item.selectedConfig
    const finish = "finishes" in product && product.finishes.length ?
      product.finishes.some(f => f.available && f.name === item.selectedFinish) : !item.selectedFinish
    const fee = item.includeInstallation ? product.installationKes : 0
    if (!config || !finish || fee === undefined || (item.includeInstallation && (!fee || fee !== item.installationFee)))
      throw new Error("Options changed")
    total += (product.priceKes + fee) * item.quantity
    return { id: product.id, sku: product.sku, quantity: item.quantity, price: product.priceKes,
      install: !!item.includeInstallation, fee, options: [item.selectedConfig,item.selectedFinish].filter(Boolean).join(" / ") }
  })
  if (total !== input.total) throw new Error("Total changed")
  if (total > MPESA_MAX_KES) throw new OverLimitError("Over M-Pesa limit")
  return { lines, total }
}
