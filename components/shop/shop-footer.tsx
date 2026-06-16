import Link from 'next/link'
import { shopConfig } from '@/lib/shop-config'

export function ShopFooter() {
  return (
    <footer className="mt-24 border-t border-white/[0.06] px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-3">
        <div>
          <p className="font-mono text-2xl font-bold tracking-tight text-white">
            {shopConfig.brandName}
          </p>
          <p className="mt-4 font-mono text-xs text-white/45">
            2026 {shopConfig.brandName}. All rights reserved.
          </p>
        </div>

        <div>
          <p className="font-mono text-sm text-white/80">Collections</p>
          <ul className="mt-4 space-y-2 font-mono text-sm">
            {shopConfig.products.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/shop/${p.slug}`}
                  className="text-white/50 transition-colors duration-300 hover:text-white"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-sm text-white/80">Resources</p>
          <ul className="mt-4 space-y-2 font-mono text-sm text-white/50">
            <li>About us</li>
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
            <li>Return Policy</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
