import { notFound } from "next/navigation"
import { SiteShell } from "@/components/site-shell"
import { ProductDetailView } from "@/components/product-detail-view"
import { getHardwareById, getRelatedHardware, hardwareProducts } from "@/lib/catalog"

export function generateStaticParams() {
  return hardwareProducts.map((p) => ({ id: p.id }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getHardwareById(id)

  if (!product) {
    notFound()
  }

  const related = getRelatedHardware(product.id, 3)

  return (
    <SiteShell>
      <ProductDetailView product={product} related={related} />
    </SiteShell>
  )
}
