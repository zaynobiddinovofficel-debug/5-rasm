import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ items, layout = 'grid' }) => {
  if (layout === 'list') {
    return <div className="grid gap-4">{items.map((p) => <ProductCard key={p.id} product={p} layout="list" />)}</div>;
  }
  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {items.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
};

export default ProductGrid;
