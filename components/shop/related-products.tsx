import { ProductCard } from './product-card'
import { shopConfig } from '@/lib/shop-config'

export function RelatedProducts({ currentSlug }: { currentSlug: string }) {
  const others = shopConfig.products.filter((p) => p.slug !== currentSlug)
  if (others.length === 0) return null

  return (
    <section className="mt-24">
      <h2 className="font-mono text-3xl font-medium tracking-tight text-white md:text-4xl">
        You might also like:
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {others.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  )
}
