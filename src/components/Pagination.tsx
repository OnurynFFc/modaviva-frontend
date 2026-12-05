interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

/** Paginação numerada com botões Anterior/Próxima. */
export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages: number[] = []
  for (
    let current = Math.max(1, page - 2);
    current <= Math.min(totalPages, page + 2);
    current += 1
  ) {
    pages.push(current)
  }

  function goTo(next: number) {
    if (next >= 1 && next <= totalPages && next !== page) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      onChange(next)
    }
  }

  return (
    <nav className="flex items-center justify-center gap-1" aria-label="Paginação">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => goTo(page - 1)}
        className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Anterior
      </button>
      {pages.map((current) => (
        <button
          key={current}
          type="button"
          onClick={() => goTo(current)}
          aria-current={current === page ? 'page' : undefined}
          className={`h-9 w-9 rounded-lg text-sm font-medium transition-colors ${
            current === page
              ? 'bg-neutral-900 text-white'
              : 'text-neutral-700 hover:bg-neutral-100'
          }`}
        >
          {current}
        </button>
      ))}
      <button
        type="button"
        disabled={page === totalPages}
        onClick={() => goTo(page + 1)}
        className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Próxima
      </button>
    </nav>
  )
}
