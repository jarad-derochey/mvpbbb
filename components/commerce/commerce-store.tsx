'use client'

import { CommerceProvider } from './commerce-provider'
import { CommerceBanner, CommerceNavbar } from './commerce-navbar'
import { CommerceSummary } from './commerce-summary'
import { CommerceItems } from './commerce-items'
import { CommerceCart } from './commerce-cart'

export function CommerceStore() {
  return (
    <CommerceProvider>
      <div className="relative flex min-h-screen flex-col bg-white font-mono text-gray-900">
        <CommerceBanner />
        <CommerceNavbar />
        <main className="mx-auto flex w-full max-w-5xl grow flex-col pt-[5.5rem] pb-24">
          <div className="flex grow flex-col md:flex-row">
            <CommerceSummary />
            <CommerceItems />
          </div>
        </main>
        <CommerceCart />
      </div>
    </CommerceProvider>
  )
}
