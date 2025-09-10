import React from 'react';
import { CartItem } from '../../types';
import { Plus, Minus, Trash2, XCircle, ShoppingCart } from 'lucide-react';
import Button from '../ui/Button';

interface TransactionCartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  subtotal: number;
  tax: number;
  total: number;
  onPay: () => void;
}

const TransactionCart: React.FC<TransactionCartProps> = ({
  cartItems, onUpdateQuantity, onRemoveItem, onClearCart, subtotal, tax, total, onPay
}) => {
  const formatPrice = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-xl font-bold text-primary">Transaksi Saat Ini</h2>
        {cartItems.length > 0 && (
          <button onClick={onClearCart} className="text-red-500 hover:text-red-700 flex items-center text-sm">
            <XCircle size={16} className="mr-1" />
            Kosongkan
          </button>
        )}
      </div>

      <div className="flex-grow overflow-y-auto p-4">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <ShoppingCart size={48} />
            <p className="mt-4 text-center">Pilih produk dari daftar di sebelah kiri untuk memulai transaksi.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center">
                <img src={item.image} alt={item.title} className="w-14 h-14 object-cover rounded-md" />
                <div className="ml-3 flex-grow">
                  <p className="text-sm font-semibold text-gray-800 truncate">{item.title}</p>
                  <p className="text-xs text-gray-500">{formatPrice(item.price)}</p>
                  <div className="flex items-center mt-1">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                      <Minus size={12} />
                    </button>
                    <span className="mx-2 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</p>
                  <button onClick={() => onRemoveItem(item.id)} className="text-gray-400 hover:text-red-500 mt-1">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pajak (11%)</span>
              <span className="font-medium">{formatPrice(tax)}</span>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <Button onClick={onPay} className="w-full mt-4" size="lg" disabled={cartItems.length === 0}>
            Bayar
          </Button>
        </div>
      )}
    </div>
  );
};

export default TransactionCart;
