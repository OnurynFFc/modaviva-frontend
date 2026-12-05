/** Placeholders animados exibidos durante o carregamento de dados. */

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="aspect-[4/5] rounded-lg bg-neutral-200" />
      <div className="mt-3 space-y-2">
        <div className="h-3 w-1/3 rounded bg-neutral-200" />
        <div className="h-4 w-3/4 rounded bg-neutral-200" />
        <div className="h-3 w-1/2 rounded bg-neutral-200" />
        <div className="h-4 w-1/3 rounded bg-neutral-200" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({
  count = 8,
  className,
}: {
  count?: number
  className?: string
}) {
  return (
    <div
      className={className ?? 'grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4'}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-2" aria-hidden="true">
      <div className="aspect-[4/5] rounded-xl bg-neutral-200" />
      <div className="space-y-4">
        <div className="h-3 w-24 rounded bg-neutral-200" />
        <div className="h-8 w-3/4 rounded bg-neutral-200" />
        <div className="h-4 w-1/3 rounded bg-neutral-200" />
        <div className="h-8 w-32 rounded bg-neutral-200" />
        <div className="h-24 rounded bg-neutral-200" />
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-10 w-11 rounded-lg bg-neutral-200" />
          ))}
        </div>
        <div className="h-12 w-56 rounded-full bg-neutral-200" />
      </div>
    </div>
  )
}

export function PageSpinner() {
  return (
    <div className="flex items-center justify-center py-24" role="status" aria-label="Carregando página">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-neutral-200 border-t-neutral-900" />
    </div>
  )
}
