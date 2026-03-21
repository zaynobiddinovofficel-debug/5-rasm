import React from 'react';
import FallbackImage from '../common/FallbackImage';

const OfferBanner = ({ offer }) => (
  <div className="relative overflow-hidden rounded-3xl shadow-card bg-midnight text-cream">
    <FallbackImage src={offer.image} className="absolute inset-0 w-full h-full object-cover opacity-50" />
    <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/85 to-transparent"></div>
    <div className="relative p-6 max-w-xl">
      <div className="inline-flex px-3 py-1 rounded-full bg-gold text-midnight text-xs font-bold">{offer.badge}</div>
      <h3 className="mt-3 text-2xl font-display">{offer.title}</h3>
      <p className="text-cream/80 mt-1">{offer.subtitle}</p>
      <button className="mt-4 px-4 py-2 rounded-full bg-gold text-midnight font-semibold shadow-glow">{offer.cta}</button>
    </div>
  </div>
);

export default OfferBanner;
