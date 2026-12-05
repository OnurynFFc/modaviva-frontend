import { Link } from 'react-router-dom'

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Institucional',
    links: [
      { label: 'Sobre a ModaViva', to: '#' },
      { label: 'Nossas lojas', to: '#' },
      { label: 'Trabalhe conosco', to: '#' },
    ],
  },
  {
    title: 'Ajuda',
    links: [
      { label: 'Trocas e devoluções', to: '#' },
      { label: 'Guia de tamanhos', to: '#' },
      { label: 'Frete e prazos', to: '#' },
      { label: 'Fale com a gente', to: '#' },
    ],
  },
  {
    title: 'Categorias',
    links: [
      { label: 'Masculino', to: '/catalogo?category=masculino' },
      { label: 'Feminino', to: '/catalogo?category=feminino' },
      { label: 'Infantil', to: '/catalogo?category=infantil' },
      { label: 'Acessórios', to: '/catalogo?types=acessorio' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="container-app grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-2xl font-bold text-neutral-900">
            Moda<span className="text-brand-500">Viva</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-neutral-500">
            Moda contemporânea e atemporal, com curadoria de peças em tecidos naturais para o
            dia a dia.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-900">
              {column.title}
            </h3>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-neutral-600 transition-colors hover:text-neutral-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-neutral-200">
        <div className="container-app flex flex-col items-center justify-between gap-2 py-5 text-xs text-neutral-500 sm:flex-row">
          <p>© 2026 ModaViva. Projeto de demonstração — todos os dados são mock.</p>
          <p>Pix · Boleto · Visa · Mastercard · Elo</p>
        </div>
      </div>
    </footer>
  )
}
