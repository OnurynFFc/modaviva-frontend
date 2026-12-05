import { useMemo } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, CartTotals } from '../types'
import { submitCartLine } from '../services/api'

interface CartState {
  items: CartItem[]
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void
  /** Valida a linha na API antes de alterar o estado local. */
  addItem: (item: CartItem) => Promise<void>
  removeItem: (productId: string, size: string, color: string) => void
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void
  clear: () => void
}

const isSameLine = (item: CartItem, productId: string, size: string, color: string): boolean =>
  item.productId === productId && item.size === size && item.color === color

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isDrawerOpen: false,
      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      addItem: async (item) => {
        await submitCartLine({
          productId: item.productId,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
        })
        set((state) => {
          const existing = state.items.find((existingItem) =>
            isSameLine(existingItem, item.productId, item.size, item.color),
          )
          if (existing) {
            return {
              items: state.items.map((existingItem) =>
                isSameLine(existingItem, item.productId, item.size, item.color)
                  ? { ...existingItem, quantity: existingItem.quantity + item.quantity }
                  : existingItem,
              ),
              isDrawerOpen: true,
            }
          }
          return { items: [...state.items, item], isDrawerOpen: true }
        })
      },
      removeItem: (productId, size, color) =>
        set((state) => ({
          items: state.items.filter((item) => !isSameLine(item, productId, size, color)),
        })),
      updateQuantity: (productId, size, color, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => !isSameLine(item, productId, size, color))
              : state.items.map((item) =>
                  isSameLine(item, productId, size, color) ? { ...item, quantity } : item,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'modaviva-cart',
      // Persiste apenas os itens — estado de UI (drawer) não vai para o localStorage.
      partialize: (state) => ({ items: state.items }),
    },
  ),
)

/** Totalizadores do carrinho (memoizados para evitar re-render desnecessário). */
export function useCartTotals(): CartTotals {
  const items = useCartStore((state) => state.items)
  return useMemo(
    () => ({
      subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    [items],
  )
}
