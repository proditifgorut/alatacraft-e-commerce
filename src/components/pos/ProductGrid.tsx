import React, { useState } from 'react';
import { Product } from '../../types';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const formatPrice = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

  return (
    <div>
      <div className="sticky top-0 bg-gray-100 pt-2 pb-4 z-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari produk..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredProducts.map(product => (
          <motion.div
            key={product.id}
            onClick={() => onAddToCart(product)}
            className="bg-white rounded-lg shadow-sm cursor-pointer border border-gray-200 hover:border-accent hover:shadow-md transition-all duration-200 overflow-hidden"
            whileTap={{ scale: 0.97 }}
          >
            <img src={product.image} alt={product.title} className="w-full h-32 object-cover" />
            <div className="p-3">
              <h4 className="text-sm font-semibold text-gray-800 truncate">{product.title}</h4>
              <p className="text-xs text-gray-500 capitalize">{product.category}</p>
              <p className="text-sm font-bold text-primary mt-1">{formatPrice(product.price)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
