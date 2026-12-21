import { cache } from "react"
import { eq, isNotNull, sql } from "drizzle-orm"
import { db } from "./db"
import { products, shopSettings } from "./db/schema"
import { hardwareProducts, smartLivingKits, type HardwareProduct, type SmartLivingKit } from "./catalog"

type Row = typeof products.$inferSelect

function hardware(row: Row): HardwareProduct {
  const original = hardwareProducts.find(p => p.id === row.id)
  const description = row.description
  return {
    shortTag: row.sku, shortBenefit: description, headline: row.name, subcategory: row.category,
    caption: row.name, whoItIsFor: "", specBenefits: [], riskReversal: "",
    installationLabel: "Installation", deliveryWindow: "Contact us for delivery times",
    warranty: "Ask about warranty", slaTier: "", compare: {
      processorOrEngine: "—", memoryOrSpeed: "—", storageOrDutyCycle: "—",
      displayOrFormat: "—", weightOrFootprint: "—", warrantyTerm: "—",
    },
    ...original,
    id: row.id, name: row.name, category: row.category as HardwareProduct["category"],
    sku: row.sku, image: row.image, summary: description, price: Number(row.priceUsd), priceKes: row.priceKes!,
    installationFee: row.installationUsd, installationKes: row.installationKes, inStock: row.stock > row.reserved,
    configurations: original?.configurations.filter(c => c.available && c.priceDelta === 0) ?? [],
    finishes: original?.finishes.filter(f => f.available) ?? [],
  }
}

function kit(row: Row): SmartLivingKit {
  const original = smartLivingKits.find(k => k.id === row.id)
  return {
    coverage: "Custom package", installDays: "By appointment", includes: [],
    headline: row.name, caption: row.name, wiringNote: "", category: "Full Residence",
    ...original, id: row.id, sku: row.sku, name: row.name, image: row.image,
    summary: row.description, price: Number(row.priceUsd), priceKes: row.priceKes!, inStock: row.stock > row.reserved,
    installationFee: row.installationUsd, installationKes: row.installationKes,
  }
}

export const readCatalog = cache(async () => {
  const preview = { hardwareProducts, smartLivingKits, shipping: null as number | null, rate: null as number | null, enabled: false }
  if (!process.env.DATABASE_URL) return preview
  try {
    if (process.env.PAYHERO_ENABLED === "true") {
      // On Hobby, the scheduled sweep is daily. Release stale holds before displaying stock.
      await db.execute(sql`select expire_orders() where exists (
        select 1 from orders where status='PENDING' and payment_status='UNPAID' and expires_at <= now()
      )`)
    }
    const rows = await db.select().from(products).where(eq(products.active, true)).orderBy(products.name)
    const live = rows.filter(row => row.priceKes !== null && row.priceUsd !== null)
    // Keep the original browse-only catalog during initial pricing, not after archiving.
    if (!live.length && process.env.PAYHERO_ENABLED !== "true") {
      const [priced] = await db.select({ id: products.id }).from(products)
        .where(isNotNull(products.priceKes)).limit(1)
      if (!priced) return preview
    }
    const [settings] = await db.select({ rate: shopSettings.usdKesRate }).from(shopSettings)
    const shipping = Number(process.env.SHIPPING_KES)
    return {
      hardwareProducts: live.filter(p => p.category !== "Smart Living").map(hardware),
      smartLivingKits: live.filter(p => p.category === "Smart Living").map(kit),
      shipping: Number.isSafeInteger(shipping) && shipping >= 0 && process.env.SHIPPING_KES?.trim() ? shipping : null,
      rate: settings?.rate ? Number(settings.rate) : null,
      enabled: process.env.PAYHERO_ENABLED === "true",
    }
  } catch {
    console.error("Catalog unavailable. Check database configuration and shop migrations.")
    return { ...preview, hardwareProducts: [], smartLivingKits: [] }
  }
})
