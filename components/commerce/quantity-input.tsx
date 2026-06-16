'use client'

import { useCallback, useMemo } from 'react'
import { useCommerce } from './commerce-provider'
import { PlusIcon, MinusIcon } from './icons'

function StepperButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded border border-gray-200 p-0 text-gray-900 transition-colors hover:bg-gray-100 active:scale-95"
    >
      <span className="sr-only">{label}</span>
      {children}
    </button>
  )
}

export function QuantityInput({ productId }: { productId: string }) {
  const { quantities, setQuantities } = useCommerce()

  const currentQuantity = useMemo(() => quantities[productId] || 0, [quantities, productId])

  const increment = useCallback(() => {
    setQuantities((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }))
  }, [productId, setQuantities])

  const decrement = useCallback(() => {
    setQuantities((prev) => ({ ...prev, [productId]: Math.max(0, (prev[productId] || 0) - 1) }))
  }, [productId, setQuantities])

  return (
    <div className="flex items-center gap-2">
      <StepperButton label="Decrease quantity" onClick={decrement}>
        <MinusIcon />
      </StepperButton>
      <span className="w-8 text-center font-medium text-sm">{currentQuantity}</span>
      <StepperButton label="Increase quantity" onClick={increment}>
        <PlusIcon />
      </StepperButton>
    </div>
  )
}
