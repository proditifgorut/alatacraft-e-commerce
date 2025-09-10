import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import { Package, ShieldCheck } from 'lucide-react';
import { config } from '../config';

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

const CheckoutPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('bca');
  const [isProcessing, setIsProcessing] = useState(false);

  const onSubmit = (data: FormData) => {
    setIsProcessing(true);
    console.log('Order submitted:', {
      shippingDetails: data,
      items: cartItems,
      total: totalPrice + 20000,
      paymentMethod,
    });
    
    // Simulate API call
    setTimeout(() => {
      clearCart();
      navigate('/checkout-sukses');
    }, 2000);
  };

  const formatPrice = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

  const paymentMethods = [
    { id: 'bca', name: 'Bank Transfer (BCA)', icon: config.paymentLogos.bca },
    { id: 'mandiri', name: 'Bank Transfer (Mandiri)', icon: config.paymentLogos.mandiri },
    { id: 'seabank', name: 'Bank Transfer (SeaBank)', icon: config.paymentLogos.seabank },
    { id: 'qris', name: 'QRIS', icon: config.paymentLogos.qris },
    { id: 'gopay', name: 'GoPay', icon: config.paymentLogos.gopay },
    { id: 'ovo', name: 'OVO', icon: config.paymentLogos.ovo },
    { id: 'dana', name: 'DANA', icon: config.paymentLogos.dana },
  ];

  if (cartItems.length === 0 && !isProcessing) {
     return (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-primary">Keranjang Anda kosong.</h2>
          <Button className="mt-4" onClick={() => navigate('/katalog-produk')}>Kembali Belanja</Button>
        </div>
      );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-primary mb-8 text-center">Checkout</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          <div className="lg:col-span-3 bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-primary mb-6">Informasi Pengiriman</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                <input {...register('fullName', { required: 'Nama lengkap wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input type="email" {...register('email', { required: 'Email wajib diisi', pattern: { value: /^\S+@\S+$/i, message: 'Format email tidak valid' } })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nomor Telepon</label>
                  <input {...register('phone', { required: 'Nomor telepon wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Alamat Lengkap</label>
                <textarea {...register('address', { required: 'Alamat wajib diisi' })} rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Kota</label>
                  <input {...register('city', { required: 'Kota wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Kode Pos</label>
                  <input {...register('postalCode', { required: 'Kode pos wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent" />
                  {errors.postalCode && <p className="text-red-500 text-sm mt-1">{errors.postalCode.message}</p>}
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-semibold text-primary mt-10 mb-6">Metode Pembayaran</h2>
            <div className="space-y-4">
              {paymentMethods.map(method => (
                <div key={method.id} onClick={() => setPaymentMethod(method.id)}
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${paymentMethod === method.id ? 'border-accent ring-2 ring-accent' : 'border-gray-300'}`}>
                  <input type="radio" name="paymentMethod" value={method.id} checked={paymentMethod === method.id} readOnly className="h-4 w-4 text-accent focus:ring-accent border-gray-300" />
                  <img src={method.icon} alt={method.name} className="h-6 ml-4 object-contain" />
                  <span className="ml-4 text-sm font-medium text-gray-900">{method.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-lg shadow-md sticky top-28">
              <h2 className="text-2xl font-semibold text-primary mb-6 flex items-center"><Package className="mr-2"/> Ringkasan Pesanan</h2>
              <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center">
                    <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-md" />
                    <div className="ml-4 flex-grow">
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t my-6"></div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Ongkos Kirim</span><span>{formatPrice(20000)}</span></div>
              </div>
              <div className="border-t my-6"></div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total Pembayaran</span>
                <span>{formatPrice(totalPrice + 20000)}</span>
              </div>
              <Button type="submit" className="w-full mt-8" loading={isProcessing}>
                {isProcessing ? 'Memproses...' : 'Bayar Sekarang'}
              </Button>
              <div className="flex items-center justify-center mt-4 text-sm text-gray-500">
                <ShieldCheck size={16} className="mr-2 text-green-600" />
                <span>Pembayaran Aman & Terenkripsi</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
