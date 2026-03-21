import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopHeader from './TopHeader';
import BottomNav from './BottomNav';
import CartPreviewBar from '../cart/CartPreviewBar';
import { Link } from 'react-router-dom';

const noHeaderRoutes = ['/'];

const AppShell = () => {
  const { pathname } = useLocation();
  const hideHeader = noHeaderRoutes.includes(pathname);

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {!hideHeader && <TopHeader />}
      <main className="flex-1 pb-24">
        {hideHeader ? <Outlet /> : <div className="max-w-6xl mx-auto px-4 pt-4"><Outlet /></div>}
      </main>
      {!hideHeader && <BottomNav />}
      {!hideHeader && <CartPreviewBar />}
      {hideHeader && (
        <div className="fixed bottom-6 right-6">
          <Link to="/home" className="px-4 py-3 rounded-full bg-gold text-midnight font-semibold shadow-glow">
            Menu
          </Link>
        </div>
      )}
    </div>
  );
};

export default AppShell;
