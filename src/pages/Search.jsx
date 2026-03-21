import React, { useState } from 'react';
import SearchBar from '../components/common/SearchBar';
import ProductGrid from '../components/home/ProductGrid';
import EmptyState from '../components/common/EmptyState';
import { products } from '../data/menu';

const Search = () => {
  const [q, setQ] = useState('');
  const results = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()) || p.category.includes(q.toLowerCase()));
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
      <SearchBar value={q} onChange={setQ} />
      {q && results.length === 0 && <EmptyState title="Hech narsa topilmadi" description="Boshqa so'z kiriting." />}
      {!q && <p className="text-gray-500">Mashhur qidiruvlar: palov, kabob, lag'mon</p>}
      {results.length > 0 && <ProductGrid items={results} layout="list" />}
    </div>
  );
};

export default Search;
