import Image from "next/image"
import { and, asc, eq, ilike, or, sql } from "drizzle-orm"
import { db } from "@/lib/db"
import { products, shopSettings } from "@/lib/db/schema"
import { requireAdmin } from "@/lib/auth-guards"
import { saveProduct, saveRate } from "../actions"
import { ActionForm } from "../controls"
import { categories, lowStock } from "../rules"
import { asDate, Badge, field, limit, List, money, panel, query, Title, type PageProps } from "../shared"

function Editor({ product: p }: { product?: typeof products.$inferSelect }) {
  return (
    <ActionForm action={saveProduct} label={p ? "Save changes" : "Create product"}>
      {p && <><input type="hidden" name="id" value={p.id} /><input type="hidden" name="version" value={p.updatedAt.toISOString()} /></>}
      <div className="mt-5 grid gap-4 border-t pt-4 font-medium sm:grid-cols-2">
        <label>Name<input className={field} name="name" required maxLength={255} defaultValue={p?.name} /></label>
        <label>SKU<input className={field} name="sku" required maxLength={100} defaultValue={p?.sku} readOnly={!!p?.reserved} /></label>
        <label>Category<select className={field} name="category" defaultValue={p?.category}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label>Image path in public folder<input className={field} name="image" required placeholder="/images/product.jpg" defaultValue={p?.image} /></label>
        <label className="sm:col-span-2">Description<textarea className={field} name="description" required maxLength={2000} defaultValue={p?.description} /></label>
        <label>Price (USD)<input className={field} name="price" type="number" min={0.01} step={0.01} defaultValue={p?.priceUsd ? Number(p.priceUsd) : ""} placeholder="Required to publish, e.g. 0.01" /></label>
        <label>Installation per unit (whole USD)<input className={field} name="installation" type="number" min={0} required defaultValue={p?.installationUsd ?? 0} /></label>
        <label>On hand ({p?.reserved ?? 0} reserved)<input className={field} name="stock" type="number" min={p?.reserved ?? 0} required defaultValue={p?.stock ?? 0} /></label>
        <label>Reason for change<input className={field} name="reason" required minLength={3} maxLength={300} placeholder="e.g. Supplier delivery" /></label>
        <label className="flex items-center gap-2 sm:col-span-2"><input type="checkbox" name="active" defaultChecked={p?.active} />Published in shop (uncheck to archive)</label>
      </div>
    </ActionForm>
  )
}

export default async function ProductsPage({ searchParams }: PageProps) {
  await requireAdmin()
  const f = query(await searchParams)
  const [settings] = await db.select().from(shopSettings)
  const rate = settings?.usdKesRate ? Number(settings.usdKesRate) : null
  const rows = await db.select().from(products).where(and(
    f.q ? or(ilike(products.name,f.pattern), ilike(products.sku,f.pattern)) : undefined,
    f.status === "LOW" ? sql`${products.active} AND ${products.stock} - ${products.reserved} <= ${lowStock}` :
      f.status === "PUBLISHED" ? eq(products.active,true) : f.status === "ARCHIVED" ? eq(products.active,false) : undefined
  )).orderBy(asc(products.name),asc(products.id)).limit(limit+1).offset(f.offset)
  return <>
    <Title caption={"Adjust prices and stock. Low stock means " + lowStock + " available units or fewer."}>Products</Title>
    <section className={panel}>
      <h2 className="font-bold">Exchange rate</h2>
      <p className="mt-1 text-muted-foreground">{rate ? "1 USD = KES " + rate.toLocaleString("en-KE") + " · updated " + asDate(settings.updatedAt) + ". " : "Not set. Products cannot be published or paid for until you set it. "}
        Shoppers see USD; M-Pesa charges the converted amount, rounded to the nearest shilling (at least KES 1). Saving reprices all products; placed orders keep their amounts.</p>
      <ActionForm action={saveRate} label="Save rate">
        <div className="mt-4 grid gap-4 font-medium sm:grid-cols-2">
          <label>KES per 1 USD<input className={field} name="rate" required inputMode="decimal" pattern="\d{1,6}(\.\d{1,4})?" defaultValue={rate ?? ""} placeholder="e.g. 129.50" /></label>
          <label>Reason for change<input className={field} name="reason" required minLength={3} maxLength={300} placeholder="e.g. Weekly bank rate" /></label>
        </div>
      </ActionForm>
    </section>
    <details className={panel}><summary className="cursor-pointer font-bold">Add a product</summary><Editor /></details>
    <List filters={f} count={rows.length} placeholder="Product name or SKU" statuses={["PUBLISHED","ARCHIVED","LOW"]}>
      {rows.slice(0,limit).map(p => <details key={p.id} className={panel}>
        <summary className="cursor-pointer">
          <span className="inline-flex w-[94%] flex-wrap items-center gap-4 align-middle">
            <Image width={54} height={54} alt="" src={p.image} className="size-14 rounded-lg object-contain" />
            <span className="min-w-32 flex-1"><strong>{p.name}</strong><span className="block text-muted-foreground">{p.sku}</span></span>
            <span className="tabular-nums">{p.priceUsd ? "USD " + Number(p.priceUsd).toLocaleString("en-US") + " · " : ""}{money(p.priceKes)} · {p.stock-p.reserved} available</span>
            <Badge value={p.active ? "PUBLISHED" : "ARCHIVED"} />
          </span>
        </summary>
        <Editor key={p.updatedAt.toISOString()} product={p} />
      </details>)}
    </List>
  </>
}