import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf, ShoppingCart, MonitorPlay } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const navigation = [
    { name: 'Beranda', href: '/' },
    { name: 'Katalog Produk', href: '/katalog-produk' },
    { name: 'Kit Pemasaran', href: '/kit-pemasaran' },
    { name: 'Kasir', href: '/pos' },
    { name: 'Inspirasi', href: '/inspirasi' },
    { name: 'Tentang', href: '/tentang-kami' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-secondary shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Leaf className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary font-poppins">Alatacraft</h1>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors duration-200 flex items-center space-x-1 ${
                  isActive(item.href)
                    ? 'text-accent border-b-2 border-accent'
                    : 'text-base-content hover:text-accent'
                }`}
              >
                {item.name === 'Kasir' && <MonitorPlay size={16} />}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/keranjang" className="relative p-2 text-base-content hover:text-accent transition-colors">
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
            <div className="hidden lg:flex">
              <Link
                to="/jadi-mitra"
                className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors duration-200 font-medium"
              >
                Jadi Mitra
              </Link>
            </div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-base-content hover:text-accent"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-secondary border-t"
          >
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-accent bg-green-50'
                      : 'text-base-content hover:text-accent hover:bg-gray-100'
                  }`}
                >
                  {item.name === 'Kasir' && <MonitorPlay size={16} />}
                  <span>{item.name}</span>
                </Link>
              ))}
              <Link
                to="/jadi-mitra"
                onClick={() => setIsMenuOpen(false)}
                className="block w-full mt-4 bg-accent text-white px-3 py-2 rounded-md text-center font-medium hover:bg-orange-700 transition-colors duration-200"
              >
                Jadi Mitra
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
