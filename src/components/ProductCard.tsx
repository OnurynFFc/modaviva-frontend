import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatPrice } from '../utils/format'
import { CATEGORY_LABELS, TYPE_LABELS } from '../utils/labels'
import { Rating } from './Rating'

/** Card de produto usado nas grades da home e do catálogo. */
export default function ProductCard({ product }: { product: Product }) {
  const [primaryImage, hoverImage] = product.images
  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0

  return (
    <Link
      to={`/produto/${product.slug}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 rounded-lg"
      aria-label={product.name}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-neutral-100">
        <img
          src={primaryImage}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-0"
        />
        <img
          src={hoverImage ?? primaryImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">
            -{discount}%
          </span>
        )}
        {product.tags?.includes('novo') && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-900">
            Novo
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <p className="text-xs uppercase tracking-wide text-neutral-500">
          {CATEGORY_LABELS[product.category]} · {TYPE_LABELS[product.type]}
        </p>
        <h3 className="text-sm font-medium text-neutral-900 group-hover:underline">
          {product.name}
        </h3>
        <Rating value={product.rating} count={product.reviewCount} />
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-base font-semibold text-neutral-900">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-neutral-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </p>
      </div>
    </Link>
  )
}
