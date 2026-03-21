import React from 'react';
import PremiumHero from '../components/hero/PremiumHero';
import { Link } from 'react-router-dom';
import FallbackImage from '../components/common/FallbackImage';

const Landing = () => (
  <div className="min-h-screen bg-charcoal text-cream texture-dark px-4 py-10">
    <div className="max-w-6xl mx-auto space-y-10">
      <PremiumHero />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="dark-card p-5">
          <h3 className="font-semibold text-xl">QR orqali buyurtma</h3>
          <p className="text-cream/80 mt-2">Stolingizdagi QR-ni skanerlang va menyu darhol ochiladi.</p>
        </div>
        <div className="dark-card p-5">
          <h3 className="font-semibold text-xl">Premium tajriba</h3>
          <p className="text-cream/80 mt-2">Kinematik fon, oltin aksentlar, har bir taomga e’tibor.</p>
        </div>
        <div className="dark-card p-5">
          <h3 className="font-semibold text-xl">Tez tayyorlanadi</h3>
          <p className="text-cream/80 mt-2">Taom holatini kuzating, yetkazib berish vaqtini biling.</p>
        </div>
      </div>
      <div className="card-surface p-6 grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-midnight font-semibold text-lg">Qanday ishlaydi?</h4>
          <ol className="mt-3 space-y-2 text-gray-700">
            <li>1. QR kodni skanerlang</li>
            <li>2. Kategoriya va taomni tanlang</li>
            <li>3. Savatchaga qo‘shing va tasdiqlang</li>
            <li>4. Buyurtma jarayonini kuzating</li>
          </ol>
          <Link to="/home" className="mt-4 inline-flex px-4 py-2 rounded-full bg-gold text-midnight font-semibold shadow-glow">Boshlash</Link>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-card">
          <FallbackImage src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </div>
);

export default Landing;
