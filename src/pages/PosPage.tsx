import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/mockData';
import ProductGrid from '../components/pos/ProductGrid';
import TransactionCart from '../components/pos/TransactionCart';
import PaymentModal from '../components/pos/PaymentModal';
import ReceiptModal from '../components/pos/ReceiptModal';
import OrderHistory from '../components/pos/OrderHistory';
import { CartItem, Product, CompletedOrder } from '../types';
import { LayoutGrid, History, Leaf, Power } from 'lucide-react';

type PosView = 'main' | 'history';

const PosPage: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [view, setView] = useState<PosView>('main');
  
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [isReceiptModalOpen, setReceiptModalOpen] = useState(false);
  
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>([]);
  const [currentReceipt, setCurrentReceipt] = useState<CompletedOrder | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.11; // PPN 11%
  const total = subtotal + tax;

  const handleAddToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handlePaymentSuccess = (paymentDetails: Omit<CompletedOrder, 'id' | 'items' | 'createdAt'>) => {
    const newOrder: CompletedOrder = {
      id: `ALPOS-${Date.now()}`,
      items: cart,
      ...paymentDetails,
      createdAt: new Date().toISOString(),
    };
    setCompletedOrders(prev => [newOrder, ...prev]);
    setCurrentReceipt(newOrder);
    setCart([]);
    setPaymentModalOpen(false);
    setReceiptModalOpen(true);
  };

  const handleViewReceipt = (order: CompletedOrder) => {
    setCurrentReceipt(order);
    setReceiptModalOpen(true);
  }

  return (
    <div className="h-screen w-screen bg-gray-100 flex font-poppins overflow-hidden">
      {/* Sidebar */}
      <nav className="w-20 bg-primary text-white flex flex-col items-center py-4 shadow-lg">
        <Link to="/" className="p-2 bg-white/20 rounded-lg mb-8">
          <Leaf className="w-8 h-8 text-white" />
        </Link>
        <div className="flex flex-col space-y-4">
          <button onClick={() => setView('main')} className={`p-3 rounded-lg transition-colors ${view === 'main' ? 'bg-accent' : 'hover:bg-white/10'}`}>
            <LayoutGrid className="w-6 h-6" />
          </button>
          <button onClick={() => setView('history')} className={`p-3 rounded-lg transition-colors ${view === 'history' ? 'bg-accent' : 'hover:bg-white/10'}`}>
            <History className="w-6 h-6" />
          </button>
        </div>
        <Link to="/" className="p-3 rounded-lg transition-colors hover:bg-red-500 mt-auto">
          <Power className="w-6 h-6" />
        </Link>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex h-full">
        {view === 'main' ? (
          <div className="flex-1 grid grid-cols-10 h-full">
            <div className="col-span-6 p-4 overflow-y-auto">
              <ProductGrid products={products} onAddToCart={handleAddToCart} />
            </div>
            <div className="col-span-4 bg-white border-l border-gray-200 h-full flex flex-col">
              <TransactionCart
                cartItems={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveFromCart}
                onClearCart={handleClearCart}
                subtotal={subtotal}
                tax={tax}
                total={total}
                onPay={() => setPaymentModalOpen(true)}
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 p-6 overflow-y-auto">
            <OrderHistory orders={completedOrders} onViewReceipt={handleViewReceipt} />
          </div>
        )}
      </main>

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        total={total}
        subtotal={subtotal}
        tax={tax}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {currentReceipt && (
        <ReceiptModal
          isOpen={isReceiptModalOpen}
          onClose={() => setReceiptModalOpen(false)}
          order={currentReceipt}
        />
      )}
    </div>
  );
};

export default PosPage;
