'use client'

import { useCallback, useMemo, useState } from 'react'
import { commerceConfig } from '@/lib/commerce-config'
import { useCommerce } from './commerce-provider'
import { CommerceModal } from './commerce-modal'
import { CoinbasePayIcon } from './icons'

export function CommerceCart() {
  const { quantities, products } = useCommerce()
  const [showModal, setShowModal] = useState(false)

  const totalSum = useMemo(
    () => products.reduce((sum, p) => sum + (quantities[p.id] || 0) * p.price, 0),
    [products, quantities],
  )

  const openModal = useCallback(() => setShowModal(true), [])
  const closeModal = useCallback(() => setShowModal(false), [])

  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 border-gray-200 border-t bg-white">
      {showModal && <CommerceModal closeModal={closeModal} />}
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-start justify-between py-4 md:flex-row md:items-center">
          <div className="mb-2 hidden flex-col px-4 text-xs sm:flex md:mb-0 md:w-1/3 lg:px-6">
            <span>Built with OnchainKit</span>
            <span className="pt-1 text-[8px] text-gray-600">Demo storefront</span>
          </div>
          <div className="flex w-full grow flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:gap-0 md:w-auto lg:px-6">
            <h2 className="font-bold text-lg md:w-11/12">
              TOTAL {totalSum.toFixed(2)} {commerceConfig.currency}
            </h2>
            <div className="w-64">
              <button
                type="button"
                onClick={openModal}
                disabled={!totalSum}
                className="flex w-full cursor-pointer items-center justify-center rounded-md bg-[#0052FF] px-4 py-3 font-semibold leading-normal text-gray-50 transition-colors hover:bg-[#0045D8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="mr-2 flex h-5 w-5 shrink-0 items-center justify-center">
                  <CoinbasePayIcon />
                </span>
                <span className="font-semibold leading-normal">Pay with Crypto</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
