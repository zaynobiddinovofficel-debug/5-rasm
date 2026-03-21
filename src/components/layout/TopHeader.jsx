import React from 'react';
import { Link } from 'react-router-dom';
import LanguageSwitcher from '../common/LanguageSwitcher';
import { BellIcon } from '../common/Icons';
import { useSessionStore } from '../../store/sessionStore';

const TopHeader = () => {
  const { table, branch } = useSessionStore();
  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur border-b border-softgray/60">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-midnight text-gold font-display text-xl flex items-center justify-center shadow-card">R</div>
          <div>
            <p className="text-xs text-gray-500">Rayhon Milliy Taomlari</p>
            <p className="font-semibold text-midnight">{branch} · Stol {table}</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher />
          <Link to="/notifications" className="p-2 rounded-xl bg-mist hover:bg-softgray transition relative">
            <BellIcon className="w-5 h-5 text-midnight" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full"></span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
