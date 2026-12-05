import type { Category, ProductType, SortOption } from '../types'

export const CATEGORY_LABELS: Record<Category, string> = {
  masculino: 'Masculino',
  feminino: 'Feminino',
  infantil: 'Infantil',
}

export const TYPE_LABELS: Record<ProductType, string> = {
  tshirt: 'Camisetas',
  calca: 'Calças',
  vestido: 'Vestidos',
  acessorio: 'Acessórios',
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Mais recentes' },
  { value: 'best_sellers', label: 'Mais vendidos' },
  { value: 'price_asc', label: 'Menor preço' },
  { value: 'price_desc', label: 'Maior preço' },
]

export const SIZE_FILTER_OPTIONS = ['PP', 'P', 'M', 'G', 'GG'] as const
