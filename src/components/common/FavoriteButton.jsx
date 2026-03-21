import React from 'react';
import { HeartIcon } from '../common/Icons';
import { useFavoriteStore } from '../../store/favoriteStore';

const FavoriteButton = ({ product, size = 'md' }) => {
  const { favorites, toggleFavorite } = useFavoriteStore();
  const active = favorites.some((f) => f.id === product.id);
  const base = size === 'sm' ? 'p-2' : 'p-3';
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(product);
      }}
      className={`${base} rounded-full bg-white/80 shadow-card hover:shadow-glow transition`}
    >
      <HeartIcon className={`w-5 h-5 ${active ? 'text-amber fill-amber' : 'text-midnight'}`} />
    </button>
  );
};

export default FavoriteButton;
