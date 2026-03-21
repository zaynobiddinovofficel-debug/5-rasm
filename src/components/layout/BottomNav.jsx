import React from 'react';
import { NavLink } from 'react-router-dom';
import { HomeIcon, HeartIcon, ShoppingBagIcon, ClipboardDocumentListIcon, UserCircleIcon } from '../common/Icons';

const nav = [
  { to: '/home', icon: HomeIcon, label: 'Bosh' },
  { to: '/favorites', icon: HeartIcon, label: 'Sevimli' },
  { to: '/cart', icon: ShoppingBagIcon, label: 'Savatcha' },
  { to: '/orders', icon: ClipboardDocumentListIcon, label: 'Buyurtma' },
  { to: '/profile', icon: UserCircleIcon, label: 'Profil' },
];

const BottomNav = () => (
  <nav className="fixed bottom-4 left-0 right-0 flex justify-center z-40">
    <div className="glass shadow-soft px-4 py-3 rounded-full flex gap-3 bg-midnight/85 text-cream border border-white/10">
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center px-3 py-1 rounded-2xl transition ${isActive ? 'bg-gold text-midnight shadow-glow' : 'text-cream/80'}`
          }
        >
          <item.icon className="w-5 h-5" />
          <span className="text-xs mt-1">{item.label}</span>
        </NavLink>
      ))}
    </div>
  </nav>
);

export default BottomNav;
