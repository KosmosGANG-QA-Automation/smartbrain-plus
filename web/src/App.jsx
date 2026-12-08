import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';

const Hub = lazy(() => import('./pages/Hub.jsx'));
const Catalog = lazy(() => import('./pages/Catalog.jsx'));
const Product = lazy(() => import('./pages/Product.jsx'));
const Cart = lazy(() => import('./pages/Cart.jsx'));
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const Order = lazy(() => import('./pages/Order.jsx'));
const MockPay = lazy(() => import('./pages/MockPay.jsx'));
const Account = lazy(() => import('./pages/Account.jsx'));
const Info = lazy(() => import('./pages/Info.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function ScrollTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0); }, [pathname]); return null; }

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollTop />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="container-x py-24 text-center text-muted">…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Hub />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/course/:id" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order/:id" element={<Order />} />
            <Route path="/mock-pay/:id" element={<MockPay />} />
            <Route path="/account" element={<Account />} />
            <Route path="/faq" element={<Info page="faq" />} />
            <Route path="/contact" element={<Info page="contact" />} />
            <Route path="/offer" element={<Info page="offer" />} />
            <Route path="/privacy" element={<Info page="privacy" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
