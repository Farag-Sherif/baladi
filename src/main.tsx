import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import { LangProvider } from './lib/lang';
import Layout from './components/layout/Layout';
import { Mark } from './components/brand/Ornaments';

function AppSuspenseFallback() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white pointer-events-auto select-none">
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <Mark tone="red" className="h-12 sm:h-14 w-auto" />
      </div>
    </div>
  );
}

const Home = lazy(() => import('./pages/Home'));
const ShopPage = lazy(() => import('./pages/ShopPage'));
const World = lazy(() => import('./pages/World'));
const ProductPage = lazy(() => import('./pages/ProductPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const Story = lazy(() => import('./pages/Story'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const TrackOrderPage = lazy(() => import('./pages/TrackOrderPage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <HashRouter>
        <Suspense fallback={<AppSuspenseFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/cats" element={<World species="cats" />} />
              <Route path="/cats/:sub" element={<World species="cats" />} />
              <Route path="/dogs" element={<World species="dogs" />} />
              <Route path="/dogs/:sub" element={<World species="dogs" />} />
              <Route path="/product/:slug" element={<ProductPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/story" element={<Story />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ForgotPasswordPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/account" element={<ProfilePage />} />
              <Route path="/track" element={<TrackOrderPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </LangProvider>
  </StrictMode>
);
