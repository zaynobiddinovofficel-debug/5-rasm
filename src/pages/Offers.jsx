import React from 'react';
import { promos, products } from '../data/menu';
import OfferBanner from '../components/offers/OfferBanner';
import ProductGrid from '../components/home/ProductGrid';

const Offers = () => (
  <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <h2 className="text-2xl font-display">Aksiyalar</h2>
    <div className="grid lg:grid-cols-2 gap-4">
      {promos.map((p) => <OfferBanner key={p.id} offer={p} />)}
    </div>
    <div>
      <h3 className="text-lg font-semibold mb-3">Chegirmadagi taomlar</h3>
      <ProductGrid items={products.filter((p) => p.isPromo)} layout="list" />
    </div>
  </div>
);

export default Offers;
