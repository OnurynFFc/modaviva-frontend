const priceFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

/** Formata valores monetários em BRL (ex.: R$ 79,90). */
export function formatPrice(value: number): string {
  return priceFormatter.format(value)
}

/** Formata datas ISO para leitura humana (ex.: 20 de outubro de 2026). */
export function formatDate(isoDate: string): string {
  return dateFormatter.format(new Date(isoDate))
}
