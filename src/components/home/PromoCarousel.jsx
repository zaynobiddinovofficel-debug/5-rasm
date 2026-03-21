import React, { useEffect, useState } from 'react';
import { promos } from '../../data/menu';
import { ChevronLeftIcon, ChevronRightIcon } from '../common/Icons';

const PromoCarousel = () => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % promos.length), 5000);
    return () => clearInterval(id);
  }, []);
  const next = () => setIndex((i) => (i + 1) % promos.length);
  const prev = () => setIndex((i) => (i - 1 + promos.length) % promos.length);
  const item = promos[index];

  return (
    <div className="relative overflow-hidden rounded-3xl shadow-card bg-midnight text-cream">
      <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/90 to-midnight/40"></div>
      <div className="relative p-6 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1">
          <div className="inline-flex px-3 py-1 rounded-full bg-gold text-midnight text-xs font-bold">{item.badge}</div>
          <h3 className="text-2xl font-display mt-3">{item.title}</h3>
          <p className="text-cream/80 mt-1">{item.subtitle}</p>
          <button className="mt-4 px-4 py-2 rounded-full bg-gold text-midnight font-semibold shadow-glow">{item.cta}</button>
        </div>
        <div className="flex gap-2">
          <button onClick={prev} className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition"><ChevronLeftIcon className="w-5 h-5" /></button>
          <button onClick={next} className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition"><ChevronRightIcon className="w-5 h-5" /></button>
        </div>
      </div>
    </div>
  );
};

export default PromoCarousel;
