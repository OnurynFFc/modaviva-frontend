export type Category = 'masculino' | 'feminino' | 'infantil'

export type ProductType = 'tshirt' | 'calca' | 'vestido' | 'acessorio'

/** 'Único' é usado por acessórios sem variação de tamanho. */
export type Size = 'PP' | 'P' | 'M' | 'G' | 'GG' | 'Único'

export type SortOption = 'newest' | 'best_sellers' | 'price_asc' | 'price_desc'

export type ShippingMethod = 'standard' | 'express'

export type PaymentMethod = 'pix' | 'boleto' | 'credit_card'

export interface ProductVariant {
  color: string
  colorHex: string
  sizes: Size[]
}

export interface Review {
  id: string
  author: string
  rating: number
  date: string
  comment: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  category: Category
  type: ProductType
  /** Preço em BRL. */
  price: number
  /** Preço "de" (antes do desconto), se houver. */
  compareAtPrice?: number
  images: string[]
  rating: number
  reviewCount: number
  /** Quantidade de vendas — baseia a ordenação "mais vendidos". */
  sales: number
  createdAt: string
  variants: ProductVariant[]
  reviews: Review[]
  tags?: string[]
}

export interface CartItem {
  productId: string
  slug: string
  name: string
  image: string
  price: number
  size: Size
  color: string
  colorHex?: string
  quantity: number
}

/** Payload enviado ao endpoint POST /cart para validação da linha. */
export interface CartLine {
  productId: string
  size: Size
  color: string
  quantity: number
}

export interface ProductFilters {
  category?: Category | null
  types?: ProductType[]
  sizes?: Size[]
  colors?: string[]
  minPrice?: number
  maxPrice?: number
  search?: string
}

export interface ProductQuery extends ProductFilters {
  sort?: SortOption
  page?: number
  perPage?: number
}

export interface Paginated<T> {
  items: T[]
  page: number
  perPage: number
  total: number
  totalPages: number
}

export interface CartTotals {
  subtotal: number
  itemCount: number
}

export interface OrderAddress {
  cep: string
  street: string
  number: string
  complement?: string
  district: string
  city: string
  state: string
}

export interface OrderPayload {
  customer: { name: string; email: string; phone: string }
  address: OrderAddress
  shipping: ShippingMethod
  payment: PaymentMethod
  items: { productId: string; size: Size; color: string; quantity: number; unitPrice: number }[]
  total: number
}

export interface Order {
  orderId: string
  total: number
  createdAt: string
}
