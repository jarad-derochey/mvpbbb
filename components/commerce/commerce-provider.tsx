'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { commerceConfig, type CommerceProduct } from '@/lib/commerce-config'

type Quantities = Record<string, number>

type CommerceContextType = {
  quantities: Quantities
  setQuantities: (q: Quantities | ((prev: Quantities) => Quantities)) => void
  products: CommerceProduct[]
}

const CommerceContext = createContext<CommerceContextType>({} as CommerceContextType)

export function CommerceProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>({})

  const value = useMemo(
    () => ({ quantities, setQuantities, products: commerceConfig.products }),
    [quantities],
  )

  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>
}

export function useCommerce() {
  return useContext(CommerceContext)
}
