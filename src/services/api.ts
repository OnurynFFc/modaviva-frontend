/**
 * Camada de serviços (API) — única dependência da UI com dados externos.
 *
 * - Modo mock (padrão): simula latência, filtros, paginação e erros localmente.
 * - Modo real (VITE_USE_MOCK=false): encaminha as chamadas para a API REST
 *   configurada em VITE_API_URL, mantendo os mesmos contratos.
 */

import type {
  CartLine,
  Order,
  OrderPayload,
  Paginated,
  Product,
  ProductQuery,
  SortOption,
} from '../types'
import { mockProducts } from '../data/products'

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? '/api'
const USE_MOCK = ((import.meta.env.VITE_USE_MOCK as string | undefined) ?? 'true') !== 'false'
const MOCK_LATENCY_MS = 400
const FORCE_ERROR = import.meta.env.VITE_MOCK_ERROR === 'true'

/** Erro padronizado da camada de API (exposto para tratamento na UI). */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status = 500,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** Executa o resolver em modo mock, com latência e erro opcionais. */
async function withMock<T>(resolver: () => T): Promise<T> {
  await sleep(MOCK_LATENCY_MS)
  if (FORCE_ERROR) throw new ApiError('Falha simulada de servidor (VITE_MOCK_ERROR=true).', 500)
  return resolver()
}

/** Cliente HTTP usado quando o mock está desligado. */
async function http<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!response.ok) {
    let message = `Erro ${response.status} ao chamar ${path}`
    try {
      const body = (await response.json()) as { message?: string }
      if (body?.message) message = body.message
    } catch {
      // corpo de erro não-JSON — mantém a mensagem padrão
    }
    throw new ApiError(message, response.status)
  }
  return (await response.json()) as T
}

function toQueryString(query: ProductQuery): string {
  const params = new URLSearchParams()
  if (query.category) params.set('category', query.category)
  if (query.types?.length) params.set('types', query.types.join(','))
  if (query.sizes?.length) params.set('sizes', query.sizes.join(','))
  if (query.colors?.length) params.set('colors', query.colors.join(','))
  if (query.minPrice != null) params.set('min_price', String(query.minPrice))
  if (query.maxPrice != null) params.set('max_price', String(query.maxPrice))
  if (query.search) params.set('search', query.search)
  if (query.sort) params.set('sort', query.sort)
  if (query.page) params.set('page', String(query.page))
  if (query.perPage) params.set('per_page', String(query.perPage))
  const qs = params.toString()
  return qs ? `?${qs}` : ''
}

function matchesFilters(product: Product, query: ProductQuery): boolean {
  if (query.category && product.category !== query.category) return false
  if (query.types?.length && !query.types.includes(product.type)) return false
  if (
    query.sizes?.length &&
    !product.variants.some((variant) => variant.sizes.some((size) => query.sizes?.includes(size)))
  ) {
    return false
  }
  if (
    query.colors?.length &&
    !product.variants.some((variant) => query.colors?.includes(variant.color))
  ) {
    return false
  }
  if (query.minPrice != null && product.price < query.minPrice) return false
  if (query.maxPrice != null && product.price > query.maxPrice) return false
  if (query.search) {
    const term = query.search.trim().toLowerCase()
    if (term && !`${product.name} ${product.description}`.toLowerCase().includes(term)) return false
  }
  return true
}

function sortProducts(list: Product[], sort: SortOption = 'newest'): Product[] {
  const copy = [...list]
  switch (sort) {
    case 'price_asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price_desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'best_sellers':
      return copy.sort((a, b) => b.sales - a.sales)
    case 'newest':
    default:
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }
}

// ---------------- Endpoints públicos ----------------

/** GET /products — listagem paginada com filtros e ordenação. */
export async function getProducts(query: ProductQuery = {}): Promise<Paginated<Product>> {
  if (!USE_MOCK) {
    return http<Paginated<Product>>(`/products${toQueryString(query)}`)
  }
  return withMock(() => {
    const perPage = Math.max(1, query.perPage ?? 12)
    const filtered = mockProducts.filter((product) => matchesFilters(product, query))
    const sorted = sortProducts(filtered, query.sort)
    const total = sorted.length
    const totalPages = Math.max(1, Math.ceil(total / perPage))
    const page = Math.min(Math.max(1, query.page ?? 1), totalPages)
    const start = (page - 1) * perPage
    return { items: sorted.slice(start, start + perPage), page, perPage, total, totalPages }
  })
}

/** GET /products/:idOrSlug — aceita identificador ou slug. */
export async function getProduct(idOrSlug: string): Promise<Product> {
  if (!USE_MOCK) {
    return http<Product>(`/products/${encodeURIComponent(idOrSlug)}`)
  }
  return withMock(() => {
    const product = mockProducts.find((p) => p.id === idOrSlug || p.slug === idOrSlug)
    if (!product) throw new ApiError('Produto não encontrado.', 404)
    return product
  })
}

/** POST /cart — valida a linha no "servidor" antes de alterar o carrinho local. */
export async function submitCartLine(line: CartLine): Promise<{ ok: true; line: CartLine }> {
  if (!USE_MOCK) {
    return http<{ ok: true; line: CartLine }>('/cart', {
      method: 'POST',
      body: JSON.stringify(line),
    })
  }
  return withMock(() => {
    const product = mockProducts.find((p) => p.id === line.productId)
    if (!product) throw new ApiError('Produto inválido.', 422)
    const variant = product.variants.find((v) => v.color === line.color)
    if (!variant) throw new ApiError('Cor indisponível para este produto.', 422)
    if (!variant.sizes.includes(line.size)) {
      throw new ApiError('Tamanho indisponível para esta variação.', 422)
    }
    if (line.quantity < 1) throw new ApiError('Quantidade inválida.', 422)
    return { ok: true as const, line }
  })
}

/** POST /orders — fecha o pedido (mock). */
export async function createOrder(payload: OrderPayload): Promise<Order> {
  if (!USE_MOCK) {
    return http<Order>('/orders', { method: 'POST', body: JSON.stringify(payload) })
  }
  return withMock(() => ({
    orderId: `ORD-${Date.now().toString(36).toUpperCase()}`,
    total: payload.total,
    createdAt: new Date().toISOString(),
  }))
}
