import React from 'react';
import { Link } from 'react-router-dom';

const QRSession = () => (
  <div className="max-w-md mx-auto px-4 py-10 space-y-4 text-center">
    <div className="bg-midnight text-cream rounded-3xl p-8 shadow-soft">
      <div className="w-24 h-24 mx-auto rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-4xl">📱</div>
      <h2 className="text-2xl font-display mt-4">QR orqali kirish</h2>
      <p className="text-cream/80 mt-2">Stol raqamini kiriting yoki avtomatik aniqlash</p>
      <input placeholder="Stol raqami" className="mt-4 w-full bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-cream placeholder:text-cream/60" />
      <Link to="/home" className="mt-4 block w-full px-4 py-3 rounded-full bg-gold text-midnight font-semibold shadow-glow">Davom etish</Link>
    </div>
  </div>
);

export default QRSession;
