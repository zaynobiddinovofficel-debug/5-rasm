import { create } from 'zustand';

export const useOrderStore = create(() => ({
  activeOrder: {
    id: '#A102',
    eta: '15 daqiqa',
    status: 'tayyorlanmoqda',
    timeline: ['qabul qilindi', 'tayyorlanmoqda', 'tayyor', 'olib kelinmoqda'],
    items: [
      { name: 'Choyxona Palovi', qty: 1 },
      { name: 'Anor Sharbat', qty: 2 },
    ],
  },
  history: [
    { id: '#A089', total: 134000, date: '12.03.2026', status: 'yetkazilgan', items: 4 },
    { id: '#A077', total: 86000, date: '05.03.2026', status: 'bekor qilindi', items: 2 },
  ],
}));
