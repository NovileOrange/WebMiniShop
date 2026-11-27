import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoritesState {
  ids: number[];
  toggle: (productId: number) => void;
  clear: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (productId) =>
        set((state) => ({
          ids: state.ids.includes(productId)
            ? state.ids.filter((id) => id !== productId)
            : [productId, ...state.ids],
        })),
      clear: () => set({ ids: [] }),
    }),
    { name: 'mini-shop-favorites' },
  ),
);

export const selectFavoritesCount = (s: FavoritesState) => s.ids.length;
export const selectIsFavorite = (productId: number) => (s: FavoritesState) =>
  s.ids.includes(productId);
