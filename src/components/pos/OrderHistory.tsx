import React from 'react';
import { CompletedOrder } from '../../types';
import { Receipt } from 'lucide-react';

interface OrderHistoryProps {
  orders: CompletedOrder[];
  onViewReceipt: (order: CompletedOrder) => void;
}

const OrderHistory: React.FC<OrderHistoryProps> = ({ orders, onViewReceipt }) => {
  const formatPrice = (price: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <h2 className="text-2xl font-bold text-primary mb-6">Riwayat Transaksi</h2>
      {orders.length === 0 ? (
        <p className="text-gray-500">Belum ada transaksi yang selesai.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">ID Pesanan</th>
                <th scope="col" className="px-6 py-3">Tanggal</th>
                <th scope="col" className="px-6 py-3">Total</th>
                <th scope="col" className="px-6 py-3">Metode Bayar</th>
                <th scope="col" className="px-6 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id} className="bg-white border-b hover:bg-gray-50">
                  <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                    {order.id}
                  </th>
                  <td className="px-6 py-4">
                    {new Date(order.createdAt).toLocaleString('id-ID')}
                  </td>
                  <td className="px-6 py-4 font-bold">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-6 py-4 capitalize">
                    {order.paymentMethod}
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => onViewReceipt(order)} className="font-medium text-accent hover:underline flex items-center">
                      <Receipt size={14} className="mr-1" /> Lihat Struk
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
