import { useCallback, useEffect, useState } from 'react'
import { getProduct } from '../services/api'
import type { Product } from '../types'

interface ProductState {
  product: Product | null
  loading: boolean
  error: string | null
  refetch: () => void
}

/** Busca um produto por id ou slug. */
export function useProduct(idOrSlug: string | undefined): ProductState {
  const [state, setState] = useState<Omit<ProductState, 'refetch'>>({
    product: null,
    loading: Boolean(idOrSlug),
    error: null,
  })
  const [tick, setTick] = useState(0)

  const refetch = useCallback(() => setTick((current) => current + 1), [])

  useEffect(() => {
    if (!idOrSlug) return
    let cancelled = false
    setState({ product: null, loading: true, error: null })
    getProduct(idOrSlug)
      .then((product) => {
        if (!cancelled) setState({ product, loading: false, error: null })
      })
      .catch((error: Error) => {
        if (!cancelled) setState({ product: null, loading: false, error: error.message })
      })
    return () => {
      cancelled = true
    }
  }, [idOrSlug, tick])

  return { ...state, refetch }
}
