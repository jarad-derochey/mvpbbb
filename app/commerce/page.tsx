import type { Metadata } from 'next'
import { commerceConfig } from '@/lib/commerce-config'
import { CommerceStore } from '@/components/commerce/commerce-store'

export const metadata: Metadata = {
  title: `${commerceConfig.brandLabel} — Onchain Commerce`,
  description: 'A demo onchain storefront. Pay with crypto.',
}

export default function CommercePage() {
  return <CommerceStore />
}
