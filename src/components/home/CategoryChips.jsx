import React from 'react';
import { cn } from '../../utils/cn';

const CategoryChips = ({ categories, active, onSelect }) => (
  <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
    {categories.map((c) => (
      <button
        key={c.id}
        onClick={() => onSelect(c.id)}
        className={cn(
          'px-4 py-2 rounded-full text-sm font-semibold shadow-sm border transition',
          active === c.id ? 'bg-gold text-midnight shadow-glow border-gold/60' : 'bg-white text-midnight border-softgray'
        )}
      >
        <span className="mr-1">{c.icon}</span>{c.name}
      </button>
    ))}
  </div>
);

export default CategoryChips;
