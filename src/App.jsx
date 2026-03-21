import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Search from './pages/Search';
import ProductDetails from './pages/ProductDetails';
import Favorites from './pages/Favorites';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Success from './pages/Success';
import ActiveOrder from './pages/ActiveOrder';
import OrdersHistory from './pages/OrdersHistory';
import Offers from './pages/Offers';
import Feedback from './pages/Feedback';
import Profile from './pages/Profile';
import RestaurantInfo from './pages/RestaurantInfo';
import QRSession from './pages/QRSession';
import Notifications from './pages/Notifications';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AppShell />}>
        <Route path="/home" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/search" element={<Search />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/order-active" element={<ActiveOrder />} />
        <Route path="/orders" element={<OrdersHistory />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/info" element={<RestaurantInfo />} />
        <Route path="/session" element={<QRSession />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Route>
    </Routes>
  );
}
