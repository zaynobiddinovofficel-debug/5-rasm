import React from 'react';
import { useCartStore } from '../store/cartStore';
import QuantityStepper from '../components/common/QuantityStepper';
import EmptyState from '../components/common/EmptyState';
import { formatPrice } from '../utils/format';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { items, updateQty, removeItem, subtotal } = useCartStore();
  const total = subtotal();
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
      <h2 className="text-2xl font-display">Savatcha</h2>
      {!items.length && <EmptyState title="Savatcha bo'sh" description="Menyudan taom qo'shing." action={<Link to="/home" className="px-4 py-2 bg-midnight text-cream rounded-full">Menyuga qaytish</Link>} />}
      {items.length > 0 && (
        <>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3 bg-white rounded-2xl border border-softgray/60 shadow-card p-3">
                <img src={item.image} className="w-24 h-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-midnight">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.prepTime} daq</p>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-gray-500">✕</button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <QuantityStepper value={item.qty} onChange={(v) => updateQty(item.id, v)} />
                    <p className="font-semibold text-midnight">{formatPrice(item.price * item.qty)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-white border border-softgray/60 shadow-card p-4 space-y-2">
            <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Servis</span><span>{formatPrice(5000)}</span></div>
            <div className="flex justify-between font-semibold text-midnight text-lg"><span>Jami</span><span>{formatPrice(total + 5000)}</span></div>
            <Link to="/checkout" className="mt-3 inline-flex w-full justify-center px-4 py-3 rounded-full bg-midnight text-cream font-semibold">To‘lovga o‘tish</Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
