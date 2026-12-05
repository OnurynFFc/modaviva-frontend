import type { ReactNode } from 'react'

/** Estado vazio (sem resultados, carrinho vazio etc.). */
export function EmptyState({
  title,
  message,
  action,
}: {
  title: string
  message: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 px-6 py-16 text-center">
      <svg
        viewBox="0 0 24 24"
        className="h-10 w-10 text-neutral-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M6 7h12l1 13H5L6 7z" strokeLinejoin="round" />
        <path d="M9 10V7a3 3 0 0 1 6 0v3" />
      </svg>
      <h3 className="mt-1 text-lg font-semibold text-neutral-900">{title}</h3>
      <p className="max-w-sm text-sm leading-6 text-neutral-500">{message}</p>
      {action}
    </div>
  )
}

/** Estado de erro com ação de tentar novamente. */
export function ErrorState({
  message,
  onRetry,
}: {
  message: string
  onRetry: () => void
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-6 py-16 text-center"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-10 w-10 text-red-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5M12 16.5v.01" strokeLinecap="round" />
      </svg>
      <h3 className="mt-1 text-lg font-semibold text-neutral-900">Algo deu errado</h3>
      <p className="max-w-sm text-sm leading-6 text-neutral-600">{message}</p>
      <button type="button" onClick={onRetry} className="btn-primary mt-3">
        Tentar novamente
      </button>
    </div>
  )
}
