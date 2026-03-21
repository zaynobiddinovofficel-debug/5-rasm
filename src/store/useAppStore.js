import { create } from "zustand";
import foods from "../data/foods";
import notificationsData from "../data/notifications";
import ordersData from "../data/orders";

const defaultSession = {
  table: "A12",
  branch: "Rayhon Chorsu",
  guestName: "Mehmon"
};

const useAppStore = create((set, get) => ({
  language: localStorage.getItem("lang") || "uz",
  setLanguage: (lng) => set({ language: lng }),

  foods,
  favorites: [],
  cart: [],
  notifications: notificationsData,
  activeOrder: ordersData.find((o) => o.status !== "completed"),
  orderHistory: ordersData,
  session: defaultSession,
  searchQuery: "",

  toggleFavorite: (id) =>
    set((state) => {
      const exists = state.favorites.includes(id);
      return {
        favorites: exists
          ? state.favorites.filter((f) => f !== id)
          : [...state.favorites, id]
      };
    }),

  addToCart: (id, qty = 1, note = "") =>
    set((state) => {
      const item = state.cart.find((c) => c.id === id);
      if (item) {
        return {
          cart: state.cart.map((c) =>
            c.id === id ? { ...c, qty: c.qty + qty } : c
          )
        };
      }
      return { cart: [...state.cart, { id, qty, note }] };
    }),

  updateQty: (id, qty) =>
    set((state) => ({
      cart: state.cart.map((c) => (c.id === id ? { ...c, qty } : c))
    })),

  removeFromCart: (id) =>
    set((state) => ({ cart: state.cart.filter((c) => c.id !== id) })),

  clearCart: () => set({ cart: [] }),

  setSearchQuery: (q) => set({ searchQuery: q }),

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    })),

  addFeedback: (payload) =>
    set((state) => ({
      notifications: [
        {
          id: Date.now(),
          title: "Feedback qabul qilindi",
          body: payload.text || "Rahmat!",
          type: "info",
          read: false,
          createdAt: new Date().toISOString()
        },
        ...state.notifications
      ]
    })),

  setActiveOrderStatus: (status) =>
    set((state) => ({
      activeOrder: state.activeOrder
        ? { ...state.activeOrder, status }
        : state.activeOrder
    }))
}));

export default useAppStore;
