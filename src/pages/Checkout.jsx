import React, { useState } from 'react';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/format';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { items, subtotal, clear } = useCartStore();
  const navigate = useNavigate();
  const [method, setMethod] = useState('table');
  const total = subtotal() + 5000;

  const confirm = () => {
    clear();
    navigate('/success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
      <h2 className="text-2xl font-display">To‘lov</h2>
      <div className="bg-white rounded-2xl border border-softgray/60 shadow-card p-4 space-y-3">
        <h4 className="font-semibold text-midnight">Buyurtma xulosasi</h4>
        {items.map((i) => (
          <div key={i.id} className="flex justify-between text-sm text-gray-700">
            <span>{i.name} x{i.qty}</span>
            <span>{formatPrice(i.price * i.qty)}</span>
          </div>
        ))}
        <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{formatPrice(subtotal())}</span></div>
        <div className="flex justify-between text-gray-600"><span>Servis</span><span>{formatPrice(5000)}</span></div>
        <div className="flex justify-between font-semibold text-lg text-midnight"><span>Jami</span><span>{formatPrice(total)}</span></div>
      </div>

      <div className="bg-white rounded-2xl border border-softgray/60 shadow-card p-4 space-y-3">
        <h4 className="font-semibold text-midnight">Xizmat turi</h4>
        <div className="flex gap-3">
          {['table', 'takeaway'].map((m) => (
            <button key={m} onClick={() => setMethod(m)} className={`px-4 py-3 rounded-2xl border font-semibold ${method === m ? 'bg-gold text-midnight border-gold' : 'bg-mist text-midnight border-softgray'}`}>
              {m === 'table' ? 'Stolga olib kelish' : 'Olib ketish'}
            </button>
          ))}
        </div>
      </div>

      <button onClick={confirm} className="w-full px-4 py-3 rounded-full bg-midnight text-cream font-semibold shadow-soft">Buyurtmani tasdiqlash</button>
    </div>
  );
};

export default Checkout;
