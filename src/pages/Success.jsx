import React from 'react';
import { Link } from 'react-router-dom';

const Success = () => (
  <div className="max-w-md mx-auto px-4 py-10 text-center">
    <div className="w-24 h-24 mx-auto rounded-full bg-leaf/15 text-leaf flex items-center justify-center text-4xl">✓</div>
    <h2 className="text-2xl font-display mt-4">Buyurtma qabul qilindi!</h2>
    <p className="text-gray-600 mt-2">#A103 · 15 daqiqada tayyor bo‘ladi</p>
    <div className="mt-6 space-y-3">
      <Link to="/order-active" className="block w-full px-4 py-3 rounded-full bg-midnight text-cream font-semibold">Jarayonni kuzatish</Link>
      <Link to="/home" className="block w-full px-4 py-3 rounded-full bg-mist text-midnight font-semibold">Menyuga qaytish</Link>
    </div>
  </div>
);

export default Success;
