import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore, useCartTotals } from '../store/cart'

const NAV_LINKS = [
  { to: '/catalogo?category=masculino', label: 'Masculino' },
  { to: '/catalogo?category=feminino', label: 'Feminino' },
  { to: '/catalogo?category=infantil', label: 'Infantil' },
  { to: '/catalogo?types=acessorio', label: 'Acessórios' },
  { to: '/catalogo?sort=newest', label: 'Novidades' },
]

export default function Header() {
  const navigate = useNavigate()
  const openDrawer = useCartStore((state) => state.openDrawer)
  const itemCount = useCartTotals().itemCount
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  function handleSearch(event: FormEvent) {
    event.preventDefault()
    const term = search.trim()
    if (term) {
      navigate(`/catalogo?search=${encodeURIComponent(term)}`)
      setMobileOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="bg-neutral-900 py-2 text-center text-xs font-medium tracking-wide text-white">
        Frete grátis em compras acima de R$ 299 · Troca grátis em até 30 dias
      </div>
      <div className="container-app flex items-center justify-between gap-4 py-4">
        <button
          type="button"
          aria-label="Abrir menu de navegação"
          aria-expanded={mobileOpen}
          className="rounded-full p-2 text-neutral-700 hover:bg-neutral-100 lg:hidden"
          onClick={() => setMobileOpen((current) => !current)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>

        <Link to="/" className="font-serif text-2xl font-bold tracking-tight text-neutral-900">
          Moda<span className="text-brand-500">Viva</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <form onSubmit={handleSearch} className="hidden md:block" role="search">
            <input
n              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar produtos..."
              aria-label="Buscar produtos"
              className="input-base w-44 rounded-full py-2 lg:w-64"
            />
          </form>
          <button
            type="button"
            onClick={openDrawer}
            className="relative rounded-full p-2.5 text-neutral-700 transition-colors hover:bg-neutral-100"
            aria-label={`Abrir carrinho, ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 7h12l1 13H5L6 7z" strokeLinejoin="round" />
              <path d="M9 10V7a3 3 0 0 1 6 0v3" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-neutral-200 bg-white py-3 lg:hidden" aria-label="Navegação móvel">
          <div className="container-app space-y-1">
            <form onSubmit={handleSearch} className="mb-2 md:hidden" role="search">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar produtos..."
                aria-label="Buscar produtos"
                className="input-base w-full"
              />
            </form>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
