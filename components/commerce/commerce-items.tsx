'use client'

import Image from 'next/image'
import type { CommerceProduct } from '@/lib/commerce-config'
import { commerceConfig } from '@/lib/commerce-config'
import { QuantityInput } from './quantity-input'
import { useCommerce } from './commerce-provider'

export function CommerceItems() {
  const { products } = useCommerce()

  return (
    <div className="mb-16 grow md:mb-0">
      <div className="grid h-full grid-cols-1 sm:grid-cols-2">
        {products.map((item) => (
          <CommerceItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  )
}

function CommerceItem({ id, name, price, image }: CommerceProduct) {
  return (
    <div className="group mx-auto flex w-full flex-col border-gray-100 border-b p-4 transition-colors hover:bg-gray-50 sm:mx-0 sm:border-l lg:p-6">
      <div className="mb-1 flex items-start justify-between">
        <h2 className="font-regular text-xs">{name}</h2>
      </div>
      <div className="flex grow items-center justify-center py-6">
        <Image
          src={image || '/placeholder.svg'}
          alt={name}
          width={300}
          height={300}
          className="mx-auto max-h-[220px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex items-center justify-between">
        <p className="font-regular text-xs">
          {price.toFixed(2)} {commerceConfig.currency}
        </p>
        <QuantityInput productId={id} />
      </div>
    </div>
  )
}
