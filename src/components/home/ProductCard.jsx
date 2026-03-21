import React from 'react';
import { useNavigate } from 'react-router-dom';
import PriceTag from '../common/PriceTag';
import BadgePill from '../common/BadgePill';
import FavoriteButton from '../common/FavoriteButton';
import OutOfStockOverlay from '../common/OutOfStockOverlay';
import { useCartStore } from '../../store/cartStore';
import FallbackImage from '../common/FallbackImage';

const ProductCard = ({ product, layout = 'grid' }) => {
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const badges = [];
  if (product.isPopular) badges.push({ type: 'popular', label: 'Ommabop' });
  if (product.isNew) badges.push({ type: 'new', label: 'Yangi' });
  if (product.isPromo) badges.push({ type: 'promo', label: 'Chegirma' });

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className={`relative bg-white rounded-3xl border border-softgray/60 shadow-card overflow-hidden transition hover:-translate-y-1 cursor-pointer ${layout === 'list' ? 'flex gap-4' : ''}`}
    >
      <div className={`${layout === 'list' ? 'w-32 h-32' : 'h-48'} relative`}>
        <FallbackImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
        {!product.inStock && <OutOfStockOverlay />}
      </div>
      <div className="p-4 flex-1 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm text-gray-500">{product.category}</p>
            <h4 className="text-lg font-semibold text-midnight">{product.name}</h4>
          </div>
          <FavoriteButton product={product} size="sm" />
        </div>
        <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
        <div className="flex flex-wrap gap-2">
          {badges.map((b) => <BadgePill key={b.label} type={b.type}>{b.label}</BadgePill>)}
          <BadgePill>{product.prepTime} daq</BadgePill>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <PriceTag price={product.price} oldPrice={product.oldPrice} />
          <button
            disabled={!product.inStock}
            onClick={(e) => { e.stopPropagation(); addItem(product, 1); }}
            className={`px-4 py-2 rounded-full text-sm font-semibold ${product.inStock ? 'bg-midnight text-cream hover:bg-midnight/90' : 'bg-softgray text-gray-500 cursor-not-allowed'}`}
          >
            {product.inStock ? 'Qo‘shish' : 'Tugagan'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
