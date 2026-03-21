import React from 'react';
import { useOrderStore } from '../store/orderStore';
import { formatPrice } from '../utils/format';
import EmptyState from '../components/common/EmptyState';

const OrdersHistory = () => {
  const { history } = useOrderStore();
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
      <h2 className="text-2xl font-display">Buyurtma tarixi</h2>
      {!history.length && <EmptyState title="Tarix bo'sh" description="Hali buyurtmalar yo'q." />}
      <div className="space-y-3">
        {history.map((o) => (
          <div key={o.id} className="bg-white rounded-2xl border border-softgray/60 shadow-card p-4 flex justify-between items-center">
            <div>
              <p className="font-semibold text-midnight">{o.id}</p>
              <p className="text-sm text-gray-500">{o.date} · {o.items} taom</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-midnight">{formatPrice(o.total)}</p>
              <button className="text-amber font-semibold text-sm mt-1">Qayta buyurtma</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersHistory;
