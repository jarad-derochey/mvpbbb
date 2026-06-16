'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, ShieldCheck, Truck, RotateCcw } from 'lucide-react'
import type { Product } from '@/lib/shop-config'
import { formatPrice } from '@/lib/shop-config'
import { HudFrame } from './hud-frame'
import { cn } from '@/lib/utils'

const ACCORDION_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Quality assurance',
    body: 'Every piece is inspected by hand before it ships. Built from certified organic and recycled materials to last.',
  },
  {
    icon: Truck,
    title: 'Shipping',
    body: 'Ships within 2-3 business days. Free worldwide delivery on orders above $75 with full tracking.',
  },
  {
    icon: RotateCcw,
    title: 'Return policy',
    body: '30-day no-questions returns. If the fit is not right, send it back for a full refund or exchange.',
  },
]

export function ProductDetail({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0)
  const [size, setSize] = useState<string | null>(null)
  const [openAccordion, setOpenAccordion] = useState<number | null>(null)

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
      {/* gallery */}
      <div>
        <HudFrame
          meta={product.meta}
          label={product.collectionLabel}
          line1={product.collectionLine1}
          line2={product.collectionLine2}
        >
          <Image
            key={activeImage}
            src={product.images[activeImage] || '/placeholder.svg'}
            alt={product.name}
            width={700}
            height={700}
            priority
            className="h-full w-full animate-[fadeIn_0.4s_ease] object-contain"
          />
        </HudFrame>

        {product.images.length > 1 && (
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`View image ${i + 1}`}
                className={cn(
                  'relative size-20 overflow-hidden rounded-md border bg-[#08090b] transition-all duration-300 hover:scale-105',
                  activeImage === i
                    ? 'border-white'
                    : 'border-white/10 opacity-60 hover:opacity-100',
                )}
              >
                <Image
                  src={img || '/placeholder.svg'}
                  alt=""
                  fill
                  className="object-contain p-1.5"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* details panel */}
      <div className="flex flex-col">
        <h1 className="font-mono text-4xl font-medium tracking-tight text-white text-balance md:text-5xl">
          {product.name}
        </h1>
        <p className="mt-3 font-mono text-lg text-white/80">
          {formatPrice(product.price, product.currency)}
        </p>

        {/* size selector */}
        <div className="mt-8">
          <p className="font-mono text-sm text-white/55">Size</p>
          <div className="mt-3 grid grid-cols-5 overflow-hidden rounded-lg border border-white/10">
            {product.sizes.map((s, i) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={cn(
                  'py-3 font-mono text-sm transition-colors duration-300',
                  i !== 0 && 'border-l border-white/10',
                  size === s
                    ? 'bg-white text-black'
                    : 'text-white/70 hover:bg-white/5 hover:text-white',
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* about */}
        <div className="mt-8">
          <p className="font-mono text-sm text-white/55">About</p>
          <p className="mt-3 text-white/85">{product.about}</p>
          <ul className="mt-4 space-y-2">
            {product.details.map((d) => (
              <li
                key={d}
                className="flex gap-3 text-sm leading-relaxed text-white/65"
              >
                <span className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-white/40" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* buy button */}
        <button
          type="button"
          disabled={!size}
          className={cn(
            'mt-8 w-full rounded-lg py-4 font-mono text-sm transition-all duration-300',
            size
              ? 'bg-white text-black hover:bg-white/90'
              : 'cursor-not-allowed border border-white/10 bg-white/[0.04] text-white/40',
          )}
        >
          {size ? `Add to cart — ${formatPrice(product.price, product.currency)}` : 'Select a size'}
        </button>

        {/* accordions */}
        <div className="mt-6 flex flex-col gap-2">
          {ACCORDION_ITEMS.map((item, i) => {
            const Icon = item.icon
            const open = openAccordion === i
            return (
              <div
                key={item.title}
                className="overflow-hidden rounded-lg border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setOpenAccordion(open ? null : i)}
                  className="flex w-full items-center gap-3 px-4 py-3.5 text-left font-mono text-sm text-white/80 transition-colors duration-300 hover:bg-white/[0.03]"
                >
                  <Icon className="size-4 text-white/55" />
                  {item.title}
                  <ChevronDown
                    className={cn(
                      'ml-auto size-4 text-white/55 transition-transform duration-300',
                      open && 'rotate-180',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300 ease-out',
                    open
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-sm leading-relaxed text-white/60">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
