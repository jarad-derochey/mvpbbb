import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/shop-config'
import { formatPrice } from '@/lib/shop-config'
import { HudFrame } from './hud-frame'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <HudFrame
        meta={product.meta}
        label={product.collectionLabel}
        line1={product.collectionLine1}
        line2={product.collectionLine2}
        className="transition-all duration-500 group-hover:border-white/25 group-hover:shadow-[0_0_40px_rgba(255,255,255,0.06)]"
      >
        <Image
          src={product.images[0] || '/placeholder.svg'}
          alt={product.name}
          width={500}
          height={500}
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </HudFrame>
      <div className="mt-3">
        <h3 className="font-mono text-sm text-white/85 transition-colors duration-300 group-hover:text-white">
          {product.name}
        </h3>
        <p className="mt-1 font-mono text-sm text-white/55">
          {product.price} <span className="text-white/35">{product.currency}</span>
        </p>
      </div>
    </Link>
  )
}
