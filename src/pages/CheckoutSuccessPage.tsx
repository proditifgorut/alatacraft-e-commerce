import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const CheckoutSuccessPage: React.FC = () => {
  return (
    <div className="bg-white flex items-center justify-center py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center bg-gray-50 p-10 rounded-xl shadow-lg"
      >
        <CheckCircle className="mx-auto h-20 w-20 text-green-500" />
        <h1 className="mt-6 text-3xl font-bold text-primary">Pesanan Berhasil!</h1>
        <p className="mt-4 text-gray-600">
          Terima kasih telah berbelanja di Alatacraft. Pesanan Anda sedang kami proses dan akan segera dikirimkan.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Detail pesanan dan instruksi pembayaran (jika ada) telah dikirimkan ke email Anda.
        </p>
        <div className="mt-8">
          <Link to="/katalog-produk">
            <Button>
              Lanjut Belanja
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default CheckoutSuccessPage;
