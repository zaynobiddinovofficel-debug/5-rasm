import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../utils/format';

const CartPreviewBar = () => {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal)();
  if (!items.length) return null;
  return (
    <div className="fixed bottom-20 left-0 right-0 z-30 flex justify-center">
      <div className="bg-midnight text-cream rounded-full shadow-glow flex items-center gap-4 px-5 py-3 border border-white/10">
        <div className="text-sm">{items.length} taom · {formatPrice(subtotal)}</div>
        <Link to="/cart" className="px-4 py-2 rounded-full bg-gold text-midnight font-semibold shadow-glow">Savatcha</Link>
      </div>
    </div>
  );
};

export default CartPreviewBar;
