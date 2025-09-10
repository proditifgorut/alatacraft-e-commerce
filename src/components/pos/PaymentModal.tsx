import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign, QrCode, CreditCard } from 'lucide-react';
import Button from '../ui/Button';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  subtotal: number;
  tax: number;
  onPaymentSuccess: (details: { subtotal: number; tax: number; total: number; paymentMethod: string; amountPaid?: number; change?: number; }) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, total, subtotal, tax, onPaymentSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [amountPaid, setAmountPaid] = useState(0);

  const change = useMemo(() => {
    if (paymentMethod === 'cash' && amountPaid >= total) {
      return amountPaid - total;
    }
    return 0;
  }, [amountPaid, total, paymentMethod]);

  const handleConfirmPayment = () => {
    onPaymentSuccess({
      subtotal,
      tax,
      total,
      paymentMethod,
      amountPaid: paymentMethod === 'cash' ? amountPaid : total,
      change: paymentMethod === 'cash' ? change : 0,
    });
  };

  const formatPrice = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

  const quickCashOptions = [50000, 100000, 150000, 200000, 500000].filter(val => val >= total);
  if (!quickCashOptions.some(val => val === Math.ceil(total / 50000) * 50000) && total > 0) {
    const nextNearest = Math.ceil(total / 50000) * 50000;
    if (nextNearest > 0) quickCashOptions.unshift(nextNearest);
  }
  
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[100] p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-bold text-primary">Pembayaran</h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X size={20} /></button>
            </header>
            <main className="p-6">
              <div className="text-center mb-6">
                <p className="text-gray-600">Total Tagihan</p>
                <p className="text-4xl font-bold text-accent">{formatPrice(total)}</p>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button onClick={() => setPaymentMethod('cash')} className={`flex flex-col items-center p-3 rounded-lg border-2 ${paymentMethod === 'cash' ? 'border-accent bg-orange-50' : 'border-gray-200'}`}>
                  <DollarSign className="w-6 h-6 mb-1" /> <span className="text-sm font-medium">Tunai</span>
                </button>
                <button onClick={() => setPaymentMethod('qris')} className={`flex flex-col items-center p-3 rounded-lg border-2 ${paymentMethod === 'qris' ? 'border-accent bg-orange-50' : 'border-gray-200'}`}>
                  <QrCode className="w-6 h-6 mb-1" /> <span className="text-sm font-medium">QRIS</span>
                </button>
                <button onClick={() => setPaymentMethod('card')} className={`flex flex-col items-center p-3 rounded-lg border-2 ${paymentMethod === 'card' ? 'border-accent bg-orange-50' : 'border-gray-200'}`}>
                  <CreditCard className="w-6 h-6 mb-1" /> <span className="text-sm font-medium">Kartu</span>
                </button>
              </div>

              {paymentMethod === 'cash' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Uang Diterima</label>
                    <input
                      type="number"
                      value={amountPaid || ''}
                      onChange={(e) => setAmountPaid(Number(e.target.value))}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm text-lg p-2 focus:ring-accent focus:border-accent"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickCashOptions.map(val => (
                      <button key={val} onClick={() => setAmountPaid(val)} className="px-3 py-1 bg-gray-200 rounded-md text-sm hover:bg-gray-300">{formatPrice(val)}</button>
                    ))}
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <p className="text-gray-600">Kembalian</p>
                    <p className="text-2xl font-bold text-blue-600">{formatPrice(change)}</p>
                  </div>
                </div>
              )}
              {paymentMethod === 'qris' && <div className="text-center p-4 bg-gray-100 rounded-lg">Silakan scan kode QRIS yang ditampilkan di layar customer.</div>}
              {paymentMethod === 'card' && <div className="text-center p-4 bg-gray-100 rounded-lg">Silakan gesek atau tap kartu pada mesin EDC.</div>}
            </main>
            <footer className="p-4 bg-gray-50 border-t">
              <Button onClick={handleConfirmPayment} className="w-full" size="lg" disabled={paymentMethod === 'cash' && amountPaid < total}>
                Konfirmasi Pembayaran
              </Button>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
