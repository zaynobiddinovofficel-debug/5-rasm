import { create } from 'zustand';

export const useFavoriteStore = create((set, get) => ({
  favorites: [],
  toggleFavorite: (product) => {
    const exists = get().favorites.find((f) => f.id === product.id);
    if (exists) {
      set({ favorites: get().favorites.filter((f) => f.id !== product.id) });
    } else {
      set({ favorites: [...get().favorites, product] });
    }
  },
}));
