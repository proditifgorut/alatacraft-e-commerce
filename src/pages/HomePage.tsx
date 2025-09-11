import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Target, BarChart, FileText, Users, ShoppingCart, Check, MessageCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { products } from '../data/mockData';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { config } from '../config';

const HomePage: React.FC = () => {
  const [addedToCartId, setAddedToCartId] = useState<string | null>(null);
  const { addToCart } = useCart();
  
  const featuredProducts = products.filter(p => p.popular);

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
    const message = encodeURIComponent(config.whatsapp.orderMessage(product.title, formatPrice(product.price)));
    window.open(`https://wa.me/${config.whatsapp.mainNumber}?text=${message}`, '_blank');
  };

  const programFeatures = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: 'Pelatihan Iklan Terarah',
      description: 'Belajar menentukan target audiens yang tepat di Facebook & Instagram Ads.'
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: 'Konten Siap Pakai',
      description: 'Akses ratusan foto, video, dan template desain untuk materi iklan Anda.'
    },
    {
      icon: <BarChart className="w-8 h-8 text-primary" />,
      title: 'Analitik Mudah',
      description: 'Pahami cara membaca performa iklan untuk optimalkan budget Anda.'
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: 'Dukungan Komunitas',
      description: 'Bergabung dengan komunitas mitra Alatacraft untuk berbagi tips dan sukses.'
    }
  ];

  return (
    <div className="font-poppins bg-secondary">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-green-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Karya Alam, Sentuhan Tangan. <span className="text-accent">Keindahan Otentik</span> di Rumah Anda.
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Temukan koleksi kerajinan eceng gondok premium yang dibuat dengan sepenuh hati oleh para pengrajin lokal.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/katalog-produk">
                  <Button size="lg" className="flex items-center space-x-2 w-full sm:w-auto">
                    <span>Lihat Koleksi</span>
                    <ArrowRight size={20} />
                  </Button>
                </Link>
                <Link to="/tentang-kami">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary w-full sm:w-auto">
                    Cerita Kami
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/500x500/F6F4F1/386641?text=Alatacraft" alt="Produk Alatacraft" className="rounded-full shadow-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Program Features Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Mengapa Memilih Alatacraft?
            </h2>
            <p className="text-lg text-base-content max-w-3xl mx-auto">
              Kami tidak hanya menciptakan produk, kami merajut cerita dan menjaga alam.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programFeatures.map((feature) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Card className="p-6 text-center h-full bg-white">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
                  <p className="text-base-content">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Produk Unggulan Kami</h2>
            <p className="text-lg text-base-content max-w-3xl mx-auto">Koleksi terbaik yang paling diminati, siap untuk Anda miliki.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col bg-white">
                  <div className="aspect-w-1 aspect-h-1">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-64 object-cover rounded-t-lg"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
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
          
          <div className="text-center mt-12">
            <Link to="/katalog-produk">
              <Button size="lg" className="flex items-center space-x-2 mx-auto">
                <span>Lihat Semua Koleksi</span>
                <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Payment and Shipping Section */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">Pembayaran & Pengiriman Terpercaya</h3>
            <p className="text-base-content max-w-2xl mx-auto mb-10">Kami mendukung berbagai metode pembayaran dan bekerja sama dengan kurir terpercaya untuk memastikan pesanan Anda sampai dengan aman.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-xl font-semibold text-center text-gray-700 mb-6">Metode Pembayaran</h4>
              <div className="flex justify-center items-center flex-wrap gap-8">
                <img src={config.paymentLogos.bca} alt="BCA" className="h-6" />
                <img src={config.paymentLogos.mandiri} alt="Mandiri" className="h-6" />
                <img src={config.paymentLogos.gopay} alt="GoPay" className="h-6" />
                <img src={config.paymentLogos.ovo} alt="OVO" className="h-6" />
                <img src={config.paymentLogos.dana} alt="DANA" className="h-6" />
                <img src={config.paymentLogos.seabank} alt="SeaBank" className="h-6" />
                <img src={config.paymentLogos.qris} alt="QRIS" className="h-8" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-xl font-semibold text-center text-gray-700 mb-6">Agen Pengiriman</h4>
              <div className="flex justify-center items-center flex-wrap gap-8">
                <img src={config.shippingLogos.jnt} alt="J&T Express" className="h-10" />
                <img src={config.shippingLogos.jne} alt="JNE" className="h-8" />
                <img src={config.shippingLogos.sicepat} alt="SiCepat" className="h-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
