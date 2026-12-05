import { Link } from 'react-router-dom'
import QuantityStepper from './QuantityStepper'
import { useCartStore, useCartTotals } from '../store/cart'
import { formatPrice } from '../utils/format'

const FREE_SHIPPING_THRESHOLD = 299

/** Drawer lateral do carrinho, aberto ao adicionar itens ou pelo ícone no header. */
export default function CartDrawer() {
  const items = useCartStore((state) => state.items)
  const isDrawerOpen = useCartStore((state) => state.isDrawerOpen)
  const closeDrawer = useCartStore((state) => state.closeDrawer)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const { subtotal, itemCount } = useCartTotals()

  const missingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
          isDrawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-label="Carrinho de compras"
        aria-hidden={!isDrawerOpen}
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-neutral-900">
            Carrinho {itemCount > 0 && <span className="text-neutral-400">({itemCount})</span>}
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fechar carrinho"
            className="rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <svg viewBox="0 0 24 24" className="h-12 w-12 text-neutral-300" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 7h12l1 13H5L6 7z" strokeLinejoin="round" />
              <path d="M9 10V7a3 3 0 0 1 6 0v3" />
            </svg>
            <p className="font-medium text-neutral-900">Seu carrinho está vazio</p>
            <p className="text-sm text-neutral-500">
              Que tal explorar as novidades da coleção?
            </p>
            <Link to="/catalogo" onClick={closeDrawer} className="btn-primary mt-2">
              Explorar produtos
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-neutral-200 px-5 py-3">
              {missingForFreeShipping > 0 ? (
                <p className="text-xs text-neutral-600">
                  Falta <span className="font-semibold">{formatPrice(missingForFreeShipping)}</span>{' '}
                  para <span className="font-semibold">frete grátis</span>
                </p>
              ) : (
                <p className="text-xs font-medium text-green-700">
                  Você ganhou frete grátis nesta compra
                </p>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className="h-full rounded-full bg-green-600 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-neutral-200 overflow-y-auto px-5">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-3 py-4"
                >
                  <Link to={`/produto/${item.slug}`} onClick={closeDrawer} className="shrink-0">
                    <img src={item.image} alt={item.name} className="h-24 w-20 rounded-lg object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/produto/${item.slug}`}
                          onClick={closeDrawer}
                          className="line-clamp-2 text-sm font-medium text-neutral-900 hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          Tam. {item.size} · {item.color}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QuantityStepper
                        quantity={item.quantity}
                        onDecrease={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity - 1)
                        }
                        onIncrease={() =>
                          updateQuantity(item.productId, item.size, item.color, item.quantity + 1)
                        }
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.size, item.color)}
                        className="text-xs text-neutral-500 underline transition-colors hover:text-red-600"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-3 border-t border-neutral-200 px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-600">Subtotal</span>
                <span className="text-base font-semibold text-neutral-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="btn-primary w-full"
              >
                Finalizar compra
              </Link>
              <Link
                to="/carrinho"
                onClick={closeDrawer}
                className="btn-outline w-full"
              >
                Ver carrinho completo
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
