import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import Button from '../components/ui/Button';

const CartPage: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-primary mb-8">Keranjang Belanja Anda</h1>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-16 border-2 border-dashed border-gray-300 rounded-lg">
            <ShoppingCart className="mx-auto h-16 w-16 text-gray-400" />
            <h2 className="mt-4 text-xl font-medium text-gray-900">Keranjang Anda kosong</h2>
            <p className="mt-1 text-gray-500">Sepertinya Anda belum menambahkan produk apapun.</p>
            <div className="mt-6">
              <Link to="/katalog-produk">
                <Button>
                  Mulai Belanja
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center bg-gray-50 p-4 rounded-lg shadow-sm">
                  <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-md" />
                  <div className="ml-4 flex-grow">
                    <h3 className="font-semibold text-primary">{item.title}</h3>
                    <p className="text-sm text-gray-500">{formatPrice(item.price)}</p>
                    <div className="flex items-center mt-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <Minus size={16} />
                      </button>
                      <span className="mx-3 font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-accent">{formatPrice(item.price * item.quantity)}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 mt-2">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 rounded-lg shadow-sm sticky top-28">
                <h2 className="text-xl font-bold text-primary mb-4">Ringkasan Belanja</h2>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({totalItems} produk)</span>
                    <span className="font-medium">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ongkos Kirim</span>
                    <span className="font-medium">Rp 20.000</span>
                  </div>
                </div>
                <div className="border-t my-4"></div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(totalPrice + 20000)}</span>
                </div>
                <Button onClick={() => navigate('/checkout')} className="w-full mt-6">
                  Lanjutkan ke Checkout
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
