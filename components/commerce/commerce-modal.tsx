'use client'

import { CloseIcon } from './icons'

export function CommerceModal({ closeModal }: { closeModal: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative z-10 flex max-w-lg flex-col gap-2 rounded-[10px] bg-white p-6 px-10">
        <button type="button" className="absolute top-3 right-4 text-gray-900" onClick={closeModal} aria-label="Close">
          <CloseIcon />
        </button>
        <div className="flex flex-col items-start gap-3 pt-4 pb-4">
          <div className="font-bold">Try it locally</div>
          <span className="text-sm text-gray-700">
            This is a demo storefront. In a live build, connect Coinbase Commerce + OnchainKit to enable the
            end-to-end crypto checkout flow. Your users would see the wallet payment screen here.
          </span>
          <div className="mt-2 w-full rounded-[10px] border border-gray-200 bg-gray-50 p-6 text-center">
            <div className="font-bold text-lg">Pay with Crypto</div>
            <p className="mt-1 text-gray-600 text-sm">Wallet connection + USDC checkout</p>
          </div>
          <div className="text-gray-500 text-xs">
            These products are not for sale. The checkout flow is disabled in this demo.
          </div>
        </div>
      </div>
    </div>
  )
}
