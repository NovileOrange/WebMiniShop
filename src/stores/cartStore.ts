import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/models/product';

export interface CartItem {
  productId: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  stock: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => boolean;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        const existing = get().items.find((i) => i.productId === product.id);
        const current = existing?.quantity ?? 0;
        const next = Math.min(current + quantity, product.stock);
        if (next <= current) return false;

        set((state) => ({
          items: existing
            ? state.items.map((i) =>
                i.productId === product.id ? { ...i, quantity: next, stock: product.stock } : i,
              )
            : [
                ...state.items,
                {
                  productId: product.id,
                  title: product.title,
                  price: product.finalPrice,
                  thumbnail: product.thumbnail,
                  quantity: next,
                  stock: product.stock,
                },
              ],
        }));
        return true;
      },
      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) =>
                  i.productId === productId ? { ...i, quantity: Math.min(quantity, i.stock) } : i,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'mini-shop-cart',
      version: 1,
      migrate: (persisted) => {
        const state = persisted as { items?: CartItem[] };
        return { items: (state.items ?? []).filter((i) => typeof i.stock === 'number') } as CartState;
      },
    },
  ),
);

export const selectCartCount = (s: CartState) => s.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (s: CartState) =>
  s.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
