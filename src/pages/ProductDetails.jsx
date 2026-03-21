import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/menu';
import FavoriteButton from '../components/common/FavoriteButton';
import BadgePill from '../components/common/BadgePill';
import PriceTag from '../components/common/PriceTag';
import QuantityStepper from '../components/common/QuantityStepper';
import { useCartStore } from '../store/cartStore';
import OutOfStockOverlay from '../components/common/OutOfStockOverlay';
import FallbackImage from '../components/common/FallbackImage';

const ProductDetails = () => {
  const { id } = useParams();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const [qty, setQty] = useState(1);
  const add = useCartStore((s) => s.addItem);
  const navigate = useNavigate();

  if (!product) return <div className="p-6">Topilmadi</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 grid lg:grid-cols-2 gap-6">
      <div className="relative rounded-3xl overflow-hidden shadow-card">
        <FallbackImage src={product.image} alt={product.name} className="w-full h-[320px] object-cover" />
        {!product.inStock && <OutOfStockOverlay />}
        <div className="absolute top-4 right-4"><FavoriteButton product={product} /></div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          {product.isPopular && <BadgePill type="popular">Ommabop</BadgePill>}
          {product.isNew && <BadgePill type="new">Yangi</BadgePill>}
          {product.isPromo && <BadgePill type="promo">Chegirma</BadgePill>}
        </div>
        <h2 className="text-3xl font-display text-midnight">{product.name}</h2>
        <p className="text-gray-600">{product.description}</p>
        <div className="flex gap-3 text-sm text-gray-600">
          <span>{product.weight}</span>
          <span>·</span>
          <span>{product.prepTime} daq</span>
          <span>·</span>
          <span>⭐ {product.rating}</span>
        </div>
        <PriceTag price={product.price} oldPrice={product.oldPrice} />
        <div>
          <h4 className="font-semibold text-midnight mb-2">Tarkibi</h4>
          <p className="text-gray-600">{product.ingredients}</p>
        </div>
        <div className="flex items-center gap-4">
          <QuantityStepper value={qty} onChange={setQty} />
          <button
            disabled={!product.inStock}
            onClick={() => { add(product, qty); navigate('/cart'); }}
            className={`px-5 py-3 rounded-full font-semibold ${product.inStock ? 'bg-midnight text-cream' : 'bg-softgray text-gray-500 cursor-not-allowed'}`}
          >
            Savatchaga qo‘shish
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
