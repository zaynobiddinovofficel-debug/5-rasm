import React from 'react';
import { Link } from 'react-router-dom';

const Profile = () => (
  <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">
    <div className="bg-white rounded-2xl border border-softgray/60 shadow-card p-4 flex items-center gap-3">
      <div className="w-14 h-14 rounded-2xl bg-amber/20 text-2xl flex items-center justify-center">👤</div>
      <div>
        <p className="font-semibold text-midnight">Mehmon</p>
        <p className="text-sm text-gray-500">Rayhon Chorsu · Stol A12</p>
      </div>
      <Link to="/favorites" className="ml-auto px-4 py-2 rounded-full bg-midnight text-cream text-sm font-semibold">Sevimlilar</Link>
    </div>
    <div className="grid md:grid-cols-2 gap-3">
      <Link to="/orders" className="card-surface p-4">Buyurtma tarixi</Link>
      <Link to="/notifications" className="card-surface p-4">Bildirishnomalar</Link>
      <Link to="/info" className="card-surface p-4">Restoran ma'lumotlari</Link>
      <Link to="/feedback" className="card-surface p-4">Fikr-mulohaza</Link>
    </div>
  </div>
);

export default Profile;
