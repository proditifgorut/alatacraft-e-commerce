import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import MarketingKitPage from './pages/MarketingKitPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CheckoutSuccessPage from './pages/CheckoutSuccessPage';
import PosPage from './pages/PosPage';
import InspirationPage from './pages/InspirationPage';
import BlogPage from './pages/BlogPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import { CartProvider } from './context/CartContext';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isPosPage = location.pathname === '/pos';

  return (
    <div className={`min-h-screen font-poppins text-base-content flex flex-col ${isPosPage ? 'bg-gray-100' : 'bg-secondary'}`}>
      {!isPosPage && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/katalog-produk" element={<CollectionPage />} />
          <Route path="/kit-pemasaran" element={<MarketingKitPage />} />
          <Route path="/inspirasi" element={<InspirationPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/tentang-kami" element={<AboutPage />} />
          <Route path="/jadi-mitra" element={<ContactPage />} />
          <Route path="/keranjang" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout-sukses" element={<CheckoutSuccessPage />} />
          <Route path="/pos" element={<PosPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </main>
      {!isPosPage && <Footer />}
      {!isPosPage && <WhatsAppButton />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </Router>
  );
}

export default App;
