import { notFound } from "next/navigation"
import { SiteShell } from "@/components/site-shell"
import { ProductDetailView } from "@/components/product-detail-view"
import { readCatalog } from "@/lib/shop-catalog"

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const { hardwareProducts } = await readCatalog()
  const product = hardwareProducts.find(p => p.id === id)

  if (!product) {
    notFound()
  }

  const related = hardwareProducts.filter(p => p.id !== id && p.category === product.category).slice(0, 3)

  return (
    <SiteShell>
      <ProductDetailView product={product} related={related} />
    </SiteShell>
  )
}
