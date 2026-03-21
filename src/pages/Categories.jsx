import React, { useState } from 'react';
import { categories, products } from '../data/menu';
import SearchBar from '../components/common/SearchBar';
import ProductGrid from '../components/home/ProductGrid';
import CategoryChips from '../components/home/CategoryChips';

const Categories = () => {
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');
  const filtered = products.filter((p) =>
    (active === 'all' || p.category === active) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-4">
      <h2 className="text-2xl font-display text-midnight">Kategoriyalar</h2>
      <SearchBar value={query} onChange={setQuery} />
      <CategoryChips categories={categories} active={active} onSelect={setActive} />
      <ProductGrid items={filtered} layout="list" />
    </div>
  );
};

export default Categories;
