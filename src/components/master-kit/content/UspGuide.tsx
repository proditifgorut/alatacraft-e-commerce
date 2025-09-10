import React from 'react';
import { CheckCircle } from 'lucide-react';

const UspGuide: React.FC = () => {
  return (
    <div className="space-y-6">
      <p className="text-gray-600">Unique Selling Proposition (USP) adalah alasan kuat mengapa pelanggan harus membeli produk kerajinan Anda, bukan yang lain.</p>

      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-bold text-primary mb-4">Langkah 1: Identifikasi Keunikan Produk Anda</h3>
        <p className="text-gray-600 mb-3">Apa yang membuat produk eceng gondok Anda spesial?</p>
        <ul className="space-y-2">
          <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" /><span><b>Kualitas Anyaman:</b> Lebih rapat, lebih rapi dari produk sejenis.</span></li>
          <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" /><span><b>Desain:</b> Desain modern & minimalis, atau justru sangat etnik dan detail.</span></li>
          <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" /><span><b>Cerita di Baliknya:</b> Dibuat oleh komunitas pengrajin tertentu, memberdayakan ibu-ibu, dll.</span></li>
          <li className="flex items-start"><CheckCircle className="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" /><span><b>Finishing:</b> Menggunakan lapisan anti jamur food-grade, lebih aman.</span></li>
        </ul>
      </div>

      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-bold text-primary mb-4">Langkah 2: Rumuskan USP Anda</h3>
        <p className="text-gray-600 mb-3">Gabungkan keunikan Anda dengan kebutuhan target audiens. Gunakan formula:</p>
        <p className="italic bg-gray-100 p-3 rounded-md">"Untuk [Target Audiens] yang [Kebutuhan/Masalah], [Brand Anda] menawarkan [Produk] dengan [Keunikan Anda]."</p>
        <p className="text-gray-600 mt-3"><b>Contoh:</b> "Untuk para pecinta dekorasi yang peduli lingkungan, Alatacraft menawarkan keranjang anyam dengan desain modern yang 100% dibuat tangan oleh pengrajin lokal Yogyakarta."</p>
      </div>
    </div>
  );
};

export default UspGuide;
