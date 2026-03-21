import React from 'react';

const RestaurantInfo = () => (
  <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
    <div className="rounded-3xl overflow-hidden shadow-card">
      <img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1400&q=80" className="w-full h-64 object-cover" />
    </div>
    <h2 className="text-2xl font-display">Rayhon Milliy Taomlari</h2>
    <p className="text-gray-600">An’anaviy o‘zbek ta’mi va zamonaviy restoran texnologiyasi uyg‘unligi. Halol, yangi mahsulotlar, samimiy xizmat.</p>
    <div className="grid md:grid-cols-2 gap-3">
      <div className="card-surface p-4">
        <p className="font-semibold text-midnight">Manzil</p>
        <p className="text-gray-600 mt-1">Chorsu, Toshkent</p>
        <p className="text-gray-600">Tel: +998 90 123 45 67</p>
      </div>
      <div className="card-surface p-4">
        <p className="font-semibold text-midnight">Ish vaqti</p>
        <p className="text-gray-600 mt-1">Har kuni 10:00 - 23:00</p>
        <p className="text-gray-600">Tushlik setlari · Oilaviy mehmonlar uchun</p>
      </div>
    </div>
    <div className="card-surface p-4">
      <p className="font-semibold text-midnight">Xarita</p>
      <div className="mt-2 h-48 rounded-2xl bg-mist flex items-center justify-center text-gray-500">Map placeholder</div>
    </div>
  </div>
);

export default RestaurantInfo;
