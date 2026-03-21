import React from 'react';
import { useFavoriteStore } from '../store/favoriteStore';
import ProductGrid from '../components/home/ProductGrid';
import EmptyState from '../components/common/EmptyState';

const Favorites = () => {
  const { favorites } = useFavoriteStore();
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-display mb-4">Sevimlilar</h2>
      {favorites.length ? <ProductGrid items={favorites} layout="list" /> : <EmptyState title="Sevimlilar yo‘q" description="Taomni yurakcha tugmasi bilan saqlang." />}
    </div>
  );
};

export default Favorites;
