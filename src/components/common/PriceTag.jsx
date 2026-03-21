import React from 'react';
import { formatPrice } from '../../utils/format';

const PriceTag = ({ price, oldPrice }) => (
  <div className="flex items-baseline gap-2">
    <span className="text-lg font-bold text-midnight">{formatPrice(price)}</span>
    {oldPrice && <span className="text-sm text-gray-400 line-through">{formatPrice(oldPrice)}</span>}
  </div>
);

export default PriceTag;
