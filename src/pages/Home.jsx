import React, { useMemo, useState } from 'react';
import SearchBar from '../components/common/SearchBar';
import PromoCarousel from '../components/home/PromoCarousel';
import CategoryChips from '../components/home/CategoryChips';
import ProductGrid from '../components/home/ProductGrid';
import SectionHeader from '../components/common/SectionHeader';
import { categories, products } from '../data/menu';

const Home = () => {
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const cat = activeCat === 'all' || p.category === activeCat;
      const q = p.name.toLowerCase().includes(query.toLowerCase());
      return cat && q;
    });
  }, [activeCat, query]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col gap-3">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryChips categories={categories} active={activeCat} onSelect={setActiveCat} />
      </div>

      <PromoCarousel />

      <section>
        <SectionHeader title="Ajratib ko'rsatilgan" action="Barchasi" to="/offers" />
        <ProductGrid items={products.slice(0, 3)} />
      </section>

      <section>
        <SectionHeader title="Mashhur taomlar" />
        <ProductGrid items={filtered.filter((p) => p.isPopular)} layout="list" />
      </section>

    </div>
  );
};

export default Home;
