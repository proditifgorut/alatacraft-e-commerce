import React from 'react';

const InputField = ({ label, placeholder, type = 'text' }: { label: string; placeholder: string; type?: string }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
    />
  </div>
);

const TextAreaField = ({ label, placeholder }: { label: string; placeholder: string }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <textarea
      placeholder={placeholder}
      rows={3}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent"
    ></textarea>
  </div>
);

const CustomerAvatarWorksheet: React.FC = () => {
  return (
    <div className="space-y-6">
      <p className="text-gray-600">Isi worksheet ini untuk mendapatkan gambaran yang jelas tentang siapa pelanggan ideal Anda. Semakin detail, semakin baik.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-bold text-primary col-span-full">Demografi</h3>
        <InputField label="Usia" placeholder="Contoh: 28-45 tahun" />
        <InputField label="Jenis Kelamin" placeholder="Contoh: Wanita" />
        <InputField label="Pekerjaan" placeholder="Contoh: Profesional muda, pemilik cafe, desainer interior" />
        <InputField label="Tingkat Pendapatan" placeholder="Contoh: Kelas menengah ke atas" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-bold text-primary col-span-full">Minat & Nilai</h3>
        <TextAreaField label="Minat & Hobi" placeholder="Contoh: Dekorasi rumah, sustainability, traveling, yoga, kerajinan tangan" />
        <TextAreaField label="Nilai yang Dianut" placeholder="Contoh: Peduli lingkungan, mendukung produk lokal, menyukai keunikan/otentisitas" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-bold text-primary col-span-full">Masalah & Tujuan</h3>
        <TextAreaField label="Masalah (Pain Points)" placeholder="Contoh: Bosan dengan dekorasi pabrikan, ingin rumah lebih 'hidup', sulit mencari kado yang unik" />
        <TextAreaField label="Tujuan (Goals)" placeholder="Contoh: Menciptakan rumah yang nyaman & estetik, ingin memiliki barang yang punya cerita, mendukung pengrajin lokal" />
      </div>

      <div className="text-center mt-6">
        <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-green-800 transition-colors">
          Simpan sebagai PDF (Contoh)
        </button>
      </div>
    </div>
  );
};

export default CustomerAvatarWorksheet;
