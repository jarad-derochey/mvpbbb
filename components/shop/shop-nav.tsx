'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Search, ShoppingCart } from 'lucide-react'
import { shopConfig } from '@/lib/shop-config'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/#features' },
]

export function ShopNav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-[#060709]/85 backdrop-blur-md">
      <div className="border-b border-white/[0.06]">
        <p className="py-2 text-center font-mono text-[11px] tracking-[0.14em] text-white/55">
          {shopConfig.announcement}
        </p>
      </div>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/shop"
          className="font-mono text-2xl font-bold tracking-tight text-white"
        >
          {shopConfig.brandName}
        </Link>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/shop'
                ? pathname.startsWith('/shop')
                : pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'rounded-full px-4 py-1.5 font-mono text-sm transition-colors duration-300',
                  active
                    ? 'bg-white/10 text-white'
                    : 'text-white/55 hover:text-white',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-md border border-white/10 px-3 py-1.5 font-mono text-xs text-white/70">
            {shopConfig.currencyLabel}
          </span>
          <button
            type="button"
            aria-label="Search"
            className="flex size-9 items-center justify-center rounded-md border border-white/10 text-white/70 transition-colors duration-300 hover:bg-white/5 hover:text-white"
          >
            <Search className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Cart"
            className="flex size-9 items-center justify-center rounded-md border border-white/10 text-white/70 transition-colors duration-300 hover:bg-white/5 hover:text-white"
          >
            <ShoppingCart className="size-4" />
          </button>
        </div>
      </nav>
    </header>
  )
}
