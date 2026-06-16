import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/shop/product-detail'
import { RelatedProducts } from '@/components/shop/related-products'
import { getProduct, shopConfig } from '@/lib/shop-config'

export function generateStaticParams() {
  return shopConfig.products.map((p) => ({ slug: p.slug }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  return (
    <>
      <ProductDetail product={product} />
      <RelatedProducts currentSlug={product.slug} />
    </>
  )
}
