import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  addItem: (product, qty = 1) => {
    const exists = get().items.find((i) => i.id === product.id);
    if (exists) {
      set({
        items: get().items.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i
        ),
      });
    } else {
      set({ items: [...get().items, { ...product, qty }] });
    }
  },
  removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
  updateQty: (id, qty) =>
    set({
      items: get().items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)),
    }),
  clear: () => set({ items: [] }),
  subtotal: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
}));
