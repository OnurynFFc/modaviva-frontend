import { useState } from 'react'
import type { ProductFilters } from '../types'
import { colorOptions } from '../data/products'
import { CATEGORY_LABELS, SIZE_FILTER_OPTIONS, TYPE_LABELS } from '../utils/labels'

interface FilterSidebarProps {
  filters: ProductFilters
  onChange: (patch: Partial<ProductFilters>) => void
  onClear: () => void
}

/** Painel de filtros do catálogo (categoria, tipo, tamanho, cor e faixa de preço). */
export default function FilterSidebar({ filters, onChange, onClear }: FilterSidebarProps) {
  const [minPrice, setMinPrice] = useState(filters.minPrice?.toString() ?? '')
  const [maxPrice, setMaxPrice] = useState(filters.maxPrice?.toString() ?? '')

  function toggleType(type: keyof typeof TYPE_LABELS) {
    const current = filters.types ?? []
    onChange({
      types: current.includes(type) ? current.filter((value) => value !== type) : [...current, type],
    })
  }

  function toggleSize(size: string) {
    const current = filters.sizes ?? []
    onChange({
      sizes: current.includes(size as never)
        ? current.filter((value) => value !== size)
        : [...current, size as never],
    })
  }

  function toggleColor(color: string) {
    const current = filters.colors ?? []
    onChange({
      colors: current.includes(color) ? current.filter((value) => value !== color) : [...current, color],
    })
  }

  function applyPrice() {
    onChange({
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    })
  }

  return (
    <div className="space-y-7">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">Filtros</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-medium text-brand-600 transition-colors hover:text-brand-800"
        >
          Limpar tudo
        </button>
      </div>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Categoria
        </legend>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-700">
            <input
              type="radio"
              name="category"
              checked={!filters.category}
              onChange={() => onChange({ category: null })}
              className="accent-neutral-900"
            />
            Todas
          </label>
          {(Object.keys(CATEGORY_LABELS) as (keyof typeof CATEGORY_LABELS)[]).map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-2 text-sm text-neutral-700"
            >
              <input
                type="radio"
                name="category"
                checked={filters.category === category}
                onChange={() => onChange({ category })}
                className="accent-neutral-900"
              />
              {CATEGORY_LABELS[category]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Tipo
        </legend>
        <div className="space-y-2">
          {(Object.keys(TYPE_LABELS) as (keyof typeof TYPE_LABELS)[]).map((type) => (
            <label key={type} className="flex cursor-pointer items-center gap-2 text-sm text-neutral-700">
              <input
                type="checkbox"
                checked={filters.types?.includes(type) ?? false}
                onChange={() => toggleType(type)}
                className="accent-neutral-900"
              />
              {TYPE_LABELS[type]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Tamanho
        </legend>
        <div className="flex flex-wrap gap-2">
          {SIZE_FILTER_OPTIONS.map((size) => {
            const active = filters.sizes?.includes(size) ?? false
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                aria-pressed={active}
                className={`h-9 min-w-10 rounded-lg border px-2.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-neutral-900 bg-neutral-900 text-white'
                    : 'border-neutral-300 text-neutral-700 hover:border-neutral-500'
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Cor
        </legend>
        <div className="flex flex-wrap gap-2.5">
          {colorOptions.map((color) => {
            const active = filters.colors?.includes(color.name) ?? false
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => toggleColor(color.name)}
                aria-pressed={active}
                aria-label={color.name}
                title={color.name}
                className={`h-8 w-8 rounded-full border border-neutral-300 transition-transform hover:scale-110 ${
                  active ? 'ring-2 ring-neutral-900 ring-offset-2' : ''
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {active && (
                  <svg
                    viewBox="0 0 24 24"
                    className="mx-auto h-4 w-4 text-neutral-700"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Faixa de preço (R$)
        </legend>
        <form
          onSubmit={(event) => {
            event.preventDefault()
            applyPrice()
          }}
          className="space-y-2"
        >
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={0}
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="Mín"
              aria-label="Preço mínimo"
              className="input-base w-full"
            />
            <span className="text-neutral-400">-</span>
            <input
              type="number"
              min={0}
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="Máx"
              aria-label="Preço máximo"
              className="input-base w-full"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full border border-neutral-300 py-2 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
          >
            Aplicar
          </button>
        </form>
      </fieldset>
    </div>
  )
}
