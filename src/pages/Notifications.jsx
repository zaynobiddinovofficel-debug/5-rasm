import React from 'react';
import { useNotificationStore } from '../store/notificationStore';
import EmptyState from '../components/common/EmptyState';

const Notifications = () => {
  const { notifications } = useNotificationStore();
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
      <h2 className="text-2xl font-display">Bildirishnomalar</h2>
      {!notifications.length && <EmptyState title="Bildirishnomalar yo‘q" />}
      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className="bg-white rounded-2xl border border-softgray/60 shadow-card p-4">
            <div className="flex justify-between">
              <p className="font-semibold text-midnight">{n.title}</p>
              <span className="text-xs text-gray-500">{n.time}</span>
            </div>
            <p className="text-gray-600 mt-1">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
