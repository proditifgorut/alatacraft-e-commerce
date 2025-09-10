import React from 'react';
import { Eye, Search, ShoppingCart } from 'lucide-react';

const FunnelStage = ({ icon, title, description, adTypes }: { icon: React.ReactNode, title: string, description: string, adTypes: string[] }) => (
  <div className="bg-white p-6 rounded-lg border flex flex-col">
    <div className="flex items-center mb-4">
      {icon}
      <h3 className="text-lg font-bold text-primary ml-3">{title}</h3>
    </div>
    <p className="text-gray-600 mb-4 flex-grow">{description}</p>
    <div>
      <h4 className="font-semibold mb-2">Jenis Konten/Iklan:</h4>
      <ul className="space-y-1 text-sm">
        {adTypes.map((type, i) => (
          <li key={i} className="bg-gray-100 px-2 py-1 rounded-md text-gray-700">{type}</li>
        ))}
      </ul>
    </div>
  </div>
);

const FunnelMap: React.FC = () => {
  return (
    <div className="space-y-6">
      <p className="text-gray-600">Gunakan peta ini untuk memahami jenis konten yang tepat untuk setiap tahap perjalanan pelanggan Anda saat menjual produk kerajinan.</p>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FunnelStage
          icon={<Eye className="w-6 h-6 text-blue-500" />}
          title="Awareness (Sadar)"
          description="Tujuan: Memperkenalkan keindahan dan nilai produk eceng gondok kepada audiens baru."
          adTypes={['Video sinematik produk', 'Konten "Behind the Scene" proses pembuatan', 'Edukasi tentang eceng gondok', 'Kolaborasi dengan influencer home decor']}
        />
        <FunnelStage
          icon={<Search className="w-6 h-6 text-yellow-500" />}
          title="Consideration (Pertimbangan)"
          description="Tujuan: Membuat audiens tertarik dan melihat koleksi Anda lebih jauh."
          adTypes={['Iklan Carousel menampilkan berbagai produk', 'Video testimoni pelanggan', 'Konten "5 Cara Menata Ruangan dengan Keranjang Anyam"', 'Arahkan traffic ke halaman koleksi']}
        />
        <FunnelStage
          icon={<ShoppingCart className="w-6 h-6 text-green-500" />}
          title="Conversion (Konversi)"
          description="Tujuan: Mendorong audiens yang sudah tertarik untuk membeli."
          adTypes={['Iklan retargeting untuk pengunjung web', 'Promo "Beli 1 Gratis Tatakan Gelas"', 'Iklan "Stok Terbatas" untuk produk best seller', 'Iklan pengingat keranjang (abandoned cart)']}
        />
      </div>
    </div>
  );
};

export default FunnelMap;
