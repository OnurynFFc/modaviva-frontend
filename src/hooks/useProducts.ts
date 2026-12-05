import { useCallback, useEffect, useState } from 'react'
import { getProducts } from '../services/api'
import type { Paginated, Product, ProductQuery } from '../types'

interface ProductsState {
  data: Paginated<Product> | null
  loading: boolean
  error: string | null
  refetch: () => void
}

/**
 * Busca a listagem de produtos com filtros/ordenação/paginação.
 * A query é serializada para evitar requisições redundantes.
 */
export function useProducts(query: ProductQuery): ProductsState {
  const [state, setState] = useState<Omit<ProductsState, 'refetch'>>({
    data: null,
    loading: true,
    error: null,
  })
  const [tick, setTick] = useState(0)
  const queryKey = JSON.stringify(query)

  const refetch = useCallback(() => setTick((current) => current + 1), [])

  useEffect(() => {
    let cancelled = false
    setState((previous) => ({ data: previous.data, loading: true, error: null }))
    getProducts(query)
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null })
      })
      .catch((error: Error) => {
        if (!cancelled) setState({ data: null, loading: false, error: error.message })
      })
    return () => {
      cancelled = true
    }
    // query e tick são as únicas dependências relevantes (a query entra via queryKey).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryKey, tick])

  return { ...state, refetch }
}
