import { hardwareProducts, getHardwareById, getRelatedHardware } from "./catalog"

// Compatibility adapter keeping the original andalusia-store lib/products.ts interface
export interface Product {
  id: string
  name: string
  price: number
  category: string
  image: string
  hoverImage: string
  description: string
  longDescription: string
  materials: string[]
  care: string[]
  sizes: { size: string; available: boolean }[]
  colors: { name: string; hex: string; available: boolean }[]
  details: string[]
  madeIn: string
}

export const products: Product[] = hardwareProducts.map((item) => ({
  id: item.id,
  name: item.name,
  price: item.price,
  category: item.category,
  image: item.image,
  hoverImage: item.image,
  description: item.summary,
  longDescription: item.whoItIsFor,
  materials: [item.compare.processorOrEngine, item.compare.weightOrFootprint],
  care: [item.warranty, item.slaTier],
  sizes: item.configurations.map((c) => ({ size: c.label, available: c.available })),
  colors: item.finishes,
  details: item.specBenefits.map((s) => `${s.label}: ${s.benefit}`),
  madeIn: item.deliveryWindow,
}))

export const categories = ["All", "Laptops", "Printers", "Accessories"]

export function getProductById(id: string): Product | undefined {
  const item = getHardwareById(id)
  return item ? products.find((p) => p.id === item.id) : undefined
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products
  return products.filter((p) => p.category === category)
}

export function getRelatedProducts(currentId: string, limit = 3): Product[] {
  const related = getRelatedHardware(currentId, limit)
  return related.map((r) => products.find((p) => p.id === r.id)!).filter(Boolean)
}
