import { ProductDetail } from '@/components/shop/product-detail'
import { RelatedProducts } from '@/components/shop/related-products'
import { shopConfig } from '@/lib/shop-config'

export default function ShopPage() {
  const product = shopConfig.products[0]

  return (
    <>
      <ProductDetail product={product} />
      <RelatedProducts currentSlug={product.slug} />
    </>
  )
}
