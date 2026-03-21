import { create } from 'zustand';

export const useSessionStore = create(() => ({
  table: 'A12',
  branch: 'Rayhon Chorsu',
  guestName: 'Mehmon',
}));
