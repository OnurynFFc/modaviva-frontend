interface RatingProps {
  value: number
  count?: number
  size?: 'sm' | 'md'
}

/** Estrelas de avaliação com nota opcional e total de avaliações. */
export function Rating({ value, count, size = 'sm' }: RatingProps) {
  const starClass = size === 'md' ? 'text-lg leading-none' : 'text-sm leading-none'
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`Nota ${value.toFixed(1)} de 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          aria-hidden="true"
          className={`${starClass} ${value >= star - 0.5 ? 'text-amber-500' : 'text-neutral-300'}`}
        >
          ★
        </span>
      ))}
      {count != null && (
        <span className="ml-1 text-xs text-neutral-500">
          {count} {count === 1 ? 'avaliação' : 'avaliações'}
        </span>
      )}
    </div>
  )
}
