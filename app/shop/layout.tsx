import type { Metadata } from 'next'
import { Geist_Mono } from 'next/font/google'
import { ShopNav } from '@/components/shop/shop-nav'
import { ShopFooter } from '@/components/shop/shop-footer'
import { shopConfig } from '@/lib/shop-config'

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: `${shopConfig.brandName} — Product Archive`,
  description: 'From future archives. A monospace storefront.',
}

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={`${geistMono.variable} min-h-screen bg-[#060709] text-white`}>
      <ShopNav />
      <main className="mx-auto max-w-7xl px-6 py-12">{children}</main>
      <ShopFooter />
    </div>
  )
}
