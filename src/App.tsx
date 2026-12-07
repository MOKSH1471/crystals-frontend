import { useSmoothScroll, scrollToTop } from './hooks/useSmoothScroll';
import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';

import { RequireAuth } from './components/layout/RequireAuth';

const ScrollToTopOnRoute: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    scrollToTop({ instant: true });
  }, [location.pathname, location.search]);

  return null;
};

import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Account } from './pages/Account';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/bracelets" element={<Navigate to="/shop?category=bracelets" replace />} />
      <Route path="/pyrite-frames" element={<Navigate to="/shop?category=pyrite-frames" replace />} />
      <Route path="/pyramids" element={<Navigate to="/shop?category=pyramids" replace />} />
      <Route path="/gem-trees" element={<Navigate to="/shop?category=gem-trees" replace />} />
      <Route path="/raw-pyrites" element={<Navigate to="/shop?category=raw-pyrites" replace />} />
      <Route path="/key-chains" element={<Navigate to="/shop?category=key-chains" replace />} />
      <Route path="/keychains" element={<Navigate to="/shop?category=key-chains" replace />} />
      <Route path="/anklets" element={<Navigate to="/shop?category=anklets" replace />} />
      <Route path="/product/:slug" element={<ProductDetail />} />
      <Route
        path="/checkout"
        element={
          <RequireAuth>
            <Checkout />
          </RequireAuth>
        }
      />
      <Route path="/order-success/:id" element={<OrderSuccess />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route
        path="/account"
        element={
          <RequireAuth>
            <Account />
          </RequireAuth>
        }
      />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export const App: React.FC = () => {
  useSmoothScroll();

  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <ScrollToTopOnRoute />
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--ivory-base)', color: 'var(--ink)' }}>
            <Navbar />
            <CartDrawer />

            <div style={{ flex: 1 }}>
              <AppRoutes />
            </div>

            <Footer />
          </div>

          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: 'var(--card-bg)',
                color: 'var(--ink)',
                border: '1px solid var(--line-hairline)',
                boxShadow: 'var(--shadow-card)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                borderRadius: 'var(--radius-md)',
                padding: '12px 18px',
              },
              success: {
                iconTheme: {
                  primary: '#B08D42',
                  secondary: '#FFFFFF',
                },
              },
              error: {
                iconTheme: {
                  primary: '#B5563A',
                  secondary: '#FFFFFF',
                },
              },
            }}
          />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
