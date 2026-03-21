import React from 'react';
import { Link } from 'react-router-dom';
import BadgePill from '../common/BadgePill';
import FallbackImage from '../common/FallbackImage';

const PremiumHero = () => (
  <section className="relative overflow-hidden rounded-3xl shadow-soft bg-noise-dark px-6 py-10 text-cream">
    <div className="absolute inset-0 opacity-40" style={{ background: 'radial-gradient(40% 40% at 20% 20%, rgba(246,196,82,0.3), transparent), radial-gradient(35% 35% at 80% 20%, rgba(255,139,77,0.25), transparent)' }}></div>
    <div className="relative grid lg:grid-cols-2 gap-8 items-center">
      <div>
        <BadgePill type="promo">Halol · Tez tayyorlanadi · Milliy</BadgePill>
        <h1 className="mt-4 text-4xl lg:text-5xl font-display leading-tight">Rayhon Milliy Taomlari</h1>
        <p className="mt-3 text-lg text-cream/80">QR orqali buyurtma bering, qadimiy ta'm va zamonaviy xizmat uyg'unligi.</p>
        <div className="mt-6 flex gap-3 flex-wrap">
          <Link to="/home" className="px-5 py-3 rounded-full bg-gold text-midnight font-semibold shadow-glow hover:-translate-y-0.5 transition">Menyuga o‘tish</Link>
          <Link to="/session" className="px-5 py-3 rounded-full border border-cream/30 text-cream hover:bg-cream/10 transition">QR orqali kirish</Link>
        </div>
        <div className="mt-6 flex gap-3 text-sm text-cream/70">
          <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur">Halol</div>
          <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur">Milliy taomlar</div>
          <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur">Tez tayyorlanadi</div>
        </div>
      </div>
      <div className="relative">
        <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-gold/30 blur-3xl"></div>
        <div className="absolute -right-6 bottom-10 w-32 h-32 rounded-full bg-amber/25 blur-3xl"></div>
        <div className="rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
          <FallbackImage src="https://images.unsplash.com/photo-1604908177573-052f68e0f598?auto=format&fit=crop&w=1200&q=80" alt="Palov" className="object-cover w-full h-[360px]" />
        </div>
        <div className="absolute -bottom-6 left-8 right-8 bg-white/10 backdrop-blur-lg rounded-2xl p-4 shadow-card flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/20">
            <img src="https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=200&q=80" className="w-full h-full object-cover" />
          </div>
          <div className="text-sm">
            <p className="font-semibold text-cream">Kabob Night</p>
            <p className="text-cream/80">Mol shashlik + anor sharbat 15% arzon</p>
          </div>
          <span className="ml-auto text-gold font-semibold">Chegirma</span>
        </div>
      </div>
    </div>
  </section>
);

export default PremiumHero;
