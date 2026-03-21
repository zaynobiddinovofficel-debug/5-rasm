import React from 'react';

const OutOfStockOverlay = () => (
  <div className="absolute inset-0 bg-midnight/70 backdrop-blur-md rounded-3xl flex items-center justify-center text-center text-cream px-4">
    <p className="font-semibold">Bu taom vaqtinchalik tugab qoldi</p>
  </div>
);

export default OutOfStockOverlay;
