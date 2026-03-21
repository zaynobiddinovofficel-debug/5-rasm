import React from 'react';
import { useOrderStore } from '../store/orderStore';
import OrderTimeline from '../components/orders/OrderTimeline';

const ActiveOrder = () => {
  const { activeOrder } = useOrderStore();
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
      <div className="bg-midnight text-cream rounded-3xl p-6 shadow-soft">
        <p className="text-sm text-cream/70">Buyurtma</p>
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-display">{activeOrder.id}</h2>
          <span className="px-3 py-1 rounded-full bg-gold text-midnight font-semibold">ETA {activeOrder.eta}</span>
        </div>
        <p className="text-cream/80 mt-2">Holat: {activeOrder.status}</p>
        <div className="mt-4">
          <OrderTimeline current={activeOrder.status} steps={activeOrder.timeline} />
        </div>
        <div className="mt-4 bg-white/10 rounded-2xl p-4 space-y-2">
          {activeOrder.items.map((i) => <div key={i.name} className="flex justify-between text-cream"><span>{i.name}</span><span>x{i.qty}</span></div>)}
        </div>
      </div>
    </div>
  );
};

export default ActiveOrder;
