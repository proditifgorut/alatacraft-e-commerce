import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search, ShoppingCart, MessageCircle, Check } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { Product } from '../types';
import { config } from '../config';

const CollectionPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [addedToCartId, setAddedToCartId] = useState<string | null>(null);
  const { addToCart } = useCart();

  const categories = [
    { id: 'all', name: 'Semua', count: products.length },
    { id: 'tas', name: 'Tas', count: products.filter(p => p.category === 'tas').length },
    { id: 'dekorasi', name: 'Dekorasi', count: products.filter(p => p.category === 'dekorasi').length },
    { id: 'fashion', name: 'Fashion', count: products.filter(p => p.category === 'fashion').length },
    { id: 'dapur', name: 'Dapur', count: products.filter(p => p.category === 'dapur').length }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setAddedToCartId(product.id);
    setTimeout(() => setAddedToCartId(null), 2000);
  };

  const handleWhatsAppOrder = (product: Product) => {
    const message = encodeURIComponent(`Halo Alatacraft, saya tertarik untuk memesan produk ini: ${product.title} (${formatPrice(product.price)})`);
    window.open(`https://wa.me/${config.whatsapp.mainNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="font-poppins min-h-screen bg-secondary">
      <section className="relative bg-gradient-to-br from-primary to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Katalog Produk Alatacraft
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Pilih produk untuk Anda pasarkan. Semua produk dilengkapi deskripsi dan foto berkualitas tinggi yang siap Anda gunakan.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 bg-white shadow-sm sticky top-[88px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari tas, keranjang, sandal..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <div className="flex items-center space-x-4 overflow-x-auto pb-2">
              <Filter className="w-5 h-5 text-gray-600 flex-shrink-0" />
              <div className="flex flex-nowrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex-shrink-0 ${
                      selectedCategory === category.id
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-base-content hover:bg-gray-200'
                    }`}
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-gray-500 mb-2">Produk tidak ditemukan</h3>
              <p className="text-gray-400">Coba ubah kata kunci pencarian atau filter kategori Anda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="h-full flex flex-col bg-white">
                    <div className="aspect-w-1 aspect-h-1">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-64 object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="p-6 flex flex-col flex-grow">
                      <span className="text-sm text-gray-500 capitalize mb-1">{product.category}</span>
                      <h3 className="text-lg font-bold text-primary mb-2 line-clamp-2 flex-grow">
                        {product.title}
                      </h3>
                      <div className="mb-4">
                          <div className="text-xl font-bold text-accent">
                            {formatPrice(product.price)}
                          </div>
                          {product.originalPrice && (
                            <div className="text-sm text-gray-500 line-through">
                              {formatPrice(product.originalPrice)}
                            </div>
                          )}
                      </div>

                      <div className="mt-auto space-y-2">
                         <Button
                            variant="primary"
                            className="w-full flex items-center justify-center space-x-2"
                            onClick={() => handleAddToCart(product)}
                            disabled={addedToCartId === product.id}
                          >
                            {addedToCartId === product.id ? (
                              <>
                                <Check className="w-5 h-5" />
                                <span>Ditambahkan</span>
                              </>
                            ) : (
                              <>
                                <ShoppingCart className="w-5 h-5" />
                                <span>Tambah ke Keranjang</span>
                              </>
                            )}
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full flex items-center justify-center space-x-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                            onClick={() => handleWhatsAppOrder(product)}
                          >
                            <MessageCircle className="w-5 h-5" />
                            <span>Beli via WA</span>
                          </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CollectionPage;
