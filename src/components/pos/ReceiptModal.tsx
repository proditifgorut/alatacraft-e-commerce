import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Leaf } from 'lucide-react';
import { CompletedOrder } from '../../types';
import Button from '../ui/Button';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: CompletedOrder;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ isOpen, onClose, order }) => {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = receiptRef.current?.innerHTML;
    const windowUrl = 'about:blank';
    const uniqueName = new Date().getTime();
    const windowName = 'Print' + uniqueName;
    const printWindow = window.open(windowUrl, windowName, 'left=50000,top=50000,width=0,height=0');

    if (printWindow) {
      printWindow.document.write(`<html><head><title>Struk Pembelian</title>`);
      printWindow.document.write('<style>body { font-family: monospace; line-height: 1.4; } table { width: 100%; border-collapse: collapse; } td, th { padding: 4px 0; } .right { text-align: right; } .center { text-align: center; } .total-row td { border-top: 1px dashed #000; padding-top: 5px; font-weight: bold; }</style>');
      printWindow.document.write('</head><body>');
      printWindow.document.write(printContent || '');
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }
  };

  const formatPrice = (price: number) => new Intl.NumberFormat('id-ID').format(price);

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
            className="bg-white rounded-xl shadow-2xl w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-bold text-primary">Struk Pembelian</h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100"><X size={20} /></button>
            </header>
            <main className="p-6">
              <div ref={receiptRef} className="font-mono text-xs text-black">
                <div className="text-center mb-4">
                  <h3 className="font-bold text-sm">Alatacraft</h3>
                  <p>Limboto, Gorontalo, Indonesia</p>
                  <p>{new Date(order.createdAt).toLocaleString('id-ID')}</p>
                  <p>ID: {order.id}</p>
                </div>
                <hr className="border-dashed border-black my-2" />
                <table>
                  <tbody>
                    {order.items.map(item => (
                      <tr key={item.id}>
                        <td>{item.title} <br/> {item.quantity} x {formatPrice(item.price)}</td>
                        <td className="right">{formatPrice(item.quantity * item.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <hr className="border-dashed border-black my-2" />
                <table>
                  <tbody>
                    <tr><td>Subtotal</td><td className="right">{formatPrice(order.subtotal)}</td></tr>
                    <tr><td>Pajak (11%)</td><td className="right">{formatPrice(order.tax)}</td></tr>
                    <tr className="total-row"><td>Total</td><td className="right">{formatPrice(order.total)}</td></tr>
                    <tr><td>{order.paymentMethod === 'cash' ? 'Tunai' : order.paymentMethod.toUpperCase()}</td><td className="right">{formatPrice(order.amountPaid || order.total)}</td></tr>
                    {order.paymentMethod === 'cash' && <tr><td>Kembali</td><td className="right">{formatPrice(order.change || 0)}</td></tr>}
                  </tbody>
                </table>
                <hr className="border-dashed border-black my-2" />
                <div className="text-center mt-4">
                  <p>Terima kasih telah berbelanja!</p>
                </div>
              </div>
            </main>
            <footer className="p-4 bg-gray-50 border-t flex space-x-2">
              <Button onClick={handlePrint} className="w-full flex items-center justify-center" variant="secondary">
                <Printer size={16} className="mr-2" /> Cetak
              </Button>
              <Button onClick={onClose} className="w-full">
                Tutup
              </Button>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReceiptModal;
