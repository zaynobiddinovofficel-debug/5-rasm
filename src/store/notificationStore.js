import { create } from 'zustand';
import { mockNotifications } from '../data/notifications';

export const useNotificationStore = create(() => ({
  notifications: mockNotifications,
}));
