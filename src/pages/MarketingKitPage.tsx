import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Compass, Calculator, Map, Palette, FileText, Video, Facebook, BarChart3, CheckSquare, MessageCircle
} from 'lucide-react';
import ResourceCard from '../components/master-kit/ResourceCard';
import ResourceModal from '../components/master-kit/ResourceModal';
import BudgetCalculator from '../components/master-kit/BudgetCalculator';
import CustomerAvatarWorksheet from '../components/master-kit/content/CustomerAvatarWorksheet';
import UspGuide from '../components/master-kit/content/UspGuide';
import FunnelMap from '../components/master-kit/content/FunnelMap';
import CanvaTemplatesPreview from '../components/master-kit/content/CanvaTemplatesPreview';
import CopywritingFormulas from '../components/master-kit/content/CopywritingFormulas';
import Checklist from '../components/master-kit/content/Checklist';

const MarketingKitPage: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const resourcesData = {
    'customer-avatar': { title: 'Worksheet Target Audiens (Customer Avatar)', component: <CustomerAvatarWorksheet /> },
    'usp-guide': { title: 'Panduan Menentukan USP', component: <UspGuide /> },
    'budget-calculator': { title: 'Kalkulator Anggaran & Proyeksi Iklan', component: <BudgetCalculator /> },
    'funnel-map': { title: 'Peta Strategi Konten Iklan (Funnel Mapping)', component: <FunnelMap /> },
    'canva-templates': { title: '50+ Template Desain Iklan di Canva', component: <CanvaTemplatesPreview /> },
    'copywriting-formulas': { title: 'Bank Formula Copywriting Iklan', component: <CopywritingFormulas /> },
    'vertical-video-checklist': { 
      title: 'Checklist Produksi Video Iklan Vertikal', 
      component: <Checklist items={[
        { title: 'Tampilkan Produk dalam 3 Detik Pertama', description: 'Gunakan hook visual yang kuat, misalnya proses unboxing atau produk sedang digunakan.' },
        { title: 'Pencahayaan Natural', description: 'Rekam di dekat jendela untuk menonjolkan tekstur alami produk.' },
        { title: 'Audio Jernih & Musik Tren', description: 'Gunakan musik yang sedang tren di TikTok/Reels yang sesuai dengan nuansa produk.' },
        { title: 'Fokus pada Detail & Lifestyle', description: 'Tunjukkan detail anyaman, lalu tampilkan produk dalam konteks penggunaan (di cafe, di pantai, di rumah).' },
        { title: 'Gunakan Teks Singkat', description: 'Highlight keunggulan utama: "100% Handmade", "Ramah Lingkungan".' },
        { title: 'CTA Sesuai Platform', description: 'Arahkan ke "keranjang kuning" di TikTok atau "link di bio" di Instagram.' },
      ]} /> 
    },
    'meta-blueprint': { 
      title: 'Cetak Biru Iklan Facebook & Instagram', 
      component: <Checklist items={[
        { title: 'Setup Meta Business & Commerce Manager', description: 'Hubungkan katalog produk Anda untuk fitur Instagram Shopping & Facebook Shops.' },
        { title: 'Instalasi Meta Pixel', description: 'Lacak event penting seperti "View Content", "Add to Cart", dan "Purchase".' },
        { title: 'Buat Custom & Lookalike Audiences', description: 'Targetkan ulang pengunjung web (Custom) dan cari orang yang mirip pembeli Anda (Lookalike).' },
        { title: 'Gunakan Iklan Carousel & Koleksi', description: 'Tampilkan beberapa produk sekaligus dalam satu iklan interaktif.' },
        { title: 'Jalankan Dynamic Product Ads', description: 'Tampilkan iklan produk yang pernah dilihat pengunjung secara otomatis (retargeting).' },
        { title: 'Optimalkan untuk Objektif "Purchase"', description: 'Biarkan algoritma Meta mencari orang yang paling mungkin membeli produk Anda.' },
      ]} /> 
    },
    'tiktok-blueprint': { 
      title: 'Cetak Biru Iklan TikTok', 
      component: <Checklist items={[
        { title: 'Setup TikTok Shop & Hubungkan Akun Iklan', description: 'Ini wajib untuk bisa menggunakan fitur belanja langsung di TikTok.' },
        { title: 'Buat Video Konten Organik', description: 'Fokus pada video "Get Ready With Me", "Room Makeover", atau "A Day in My Life" yang menampilkan produk.' },
        { title: 'Gunakan Spark Ads', description: 'Promosikan video organik Anda yang paling banyak ditonton untuk menjangkau audiens lebih luas.' },
        { title: 'Kolaborasi dengan Kreator', description: 'Kirim produk ke kreator konten di niche home decor atau sustainable fashion.' },
        { title: 'Jalankan Video Shopping Ads', description: 'Iklan yang memungkinkan pengguna langsung memasukkan produk ke keranjang dari video.' },
      ]} /> 
    },
    'report-dashboard': { 
      title: 'Dasbor Laporan Universal', 
      component: <div>
        <p className="text-gray-600 mb-4">Ini adalah contoh bagaimana tampilan dasbor laporan universal Anda. Hubungkan data dari Ads Manager untuk melihat semua metrik penting dalam satu tempat yang mudah dibaca.</p>
        <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/800x450/EAE7E2/49413A?text=Contoh+Dashboard+Laporan" alt="Dashboard Preview" className="rounded-lg w-full" />
        <div className="text-center mt-6">
          <a href="#" target="_blank" rel="noopener noreferrer" className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
            Dapatkan Template Google Looker Studio
          </a>
        </div>
      </div>
    },
    'optimization-checklist': { 
      title: 'Checklist Optimasi Mingguan', 
      component: <Checklist items={[
        { title: 'Analisis ROAS (Return On Ad Spend)', description: 'Fokus utama! Matikan iklan dengan ROAS di bawah target Anda.' },
        { title: 'Periksa Cost per Purchase (CPP)', description: 'Bandingkan CPP dengan margin keuntungan produk Anda.' },
        { title: 'Lihat Pemenang A/B Test', description: 'Identifikasi gambar/video/copywriting mana yang menghasilkan konversi terbaik, lalu gunakan untuk kampanye baru.' },
        { title: 'Segarkan Materi Iklan', description: 'Jika frekuensi iklan tinggi (di atas 3), ganti dengan materi iklan baru untuk menghindari kebosanan audiens.' },
        { title: 'Perluas Audiens Lookalike', description: 'Buat audiens Lookalike baru dari data pembeli 30 hari terakhir.' },
      ]} /> 
    },
  };

  const categories = [
    {
      title: 'Fondasi & Strategi',
      description: 'Bangun fondasi yang kokoh sebelum Anda beriklan.',
      resources: [
        { id: 'customer-avatar', icon: <Users className="w-6 h-6 text-primary" />, title: 'Worksheet Target Audiens', description: 'Definisikan pelanggan ideal untuk produk kerajinan Anda.', ctaText: 'Buka Worksheet', tag: 'Interaktif' },
        { id: 'usp-guide', icon: <Compass className="w-6 h-6 text-primary" />, title: 'Panduan Menentukan USP', description: 'Temukan keunikan produk eceng gondok Anda.', ctaText: 'Lihat Panduan', tag: 'Panduan' },
        { id: 'budget-calculator', icon: <Calculator className="w-6 h-6 text-primary" />, title: 'Kalkulator Anggaran Iklan', description: 'Dapatkan proyeksi realistis untuk penjualan produk Anda.', ctaText: 'Gunakan Kalkulator', tag: 'Interaktif' },
        { id: 'funnel-map', icon: <Map className="w-6 h-6 text-primary" />, title: 'Peta Strategi Funnel Iklan', description: 'Visualisasi perjalanan pelanggan dari kenal hingga beli.', ctaText: 'Lihat Peta', tag: 'Visual' },
      ],
    },
    {
      title: 'Aset Kreatif Siap Pakai',
      description: 'Hemat waktu dengan template dan formula yang sudah terbukti.',
      resources: [
        { id: 'canva-templates', icon: <Palette className="w-6 h-6 text-primary" />, title: '50+ Template Desain Canva', description: 'Template estetik untuk mempromosikan produk kerajinan.', ctaText: 'Lihat Preview', tag: 'Canva' },
        { id: 'copywriting-formulas', icon: <FileText className="w-6 h-6 text-primary" />, title: 'Bank Formula Copywriting', description: 'Formula copywriting untuk menjual produk dengan cerita.', ctaText: 'Lihat Formula', tag: 'Template' },
        { id: 'vertical-video-checklist', icon: <Video className="w-6 h-6 text-primary" />, title: 'Checklist Video Vertikal', description: 'Panduan membuat video estetik untuk TikTok & Reels.', ctaText: 'Lihat Checklist', tag: 'Checklist' },
      ],
    },
    {
      title: 'Cetak Biru Teknis per Platform',
      description: 'Panduan langkah-demi-langkah untuk eksekusi teknis.',
      resources: [
        { id: 'meta-blueprint', icon: <Facebook className="w-6 h-6 text-primary" />, title: 'Cetak Biru Iklan Meta', description: 'Checklist A-Z untuk kampanye di Facebook & Instagram.', ctaText: 'Lihat Cetak Biru', tag: 'Checklist' },
        { id: 'tiktok-blueprint', icon: <MessageCircle className="w-6 h-6 text-primary" />, title: 'Cetak Biru Iklan TikTok', description: 'Panduan setup dan strategi iklan native di TikTok.', ctaText: 'Lihat Cetak Biru', tag: 'Panduan' },
      ],
    },
    {
      title: 'Analitik & Optimasi',
      description: 'Belajar membaca data untuk meningkatkan penjualan.',
      resources: [
        { id: 'report-dashboard', icon: <BarChart3 className="w-6 h-6 text-primary" />, title: 'Dasbor Laporan Universal', description: 'Template untuk melihat metrik penting dalam satu tampilan.', ctaText: 'Lihat Contoh', tag: 'Template' },
        { id: 'optimization-checklist', icon: <CheckSquare className="w-6 h-6 text-primary" />, title: 'Checklist Optimasi Mingguan', description: 'Tugas mingguan untuk meningkatkan performa iklan.', ctaText: 'Lihat Checklist', tag: 'Checklist' },
      ],
    },
  ];

  const currentModalData = activeModal ? resourcesData[activeModal as keyof typeof resourcesData] : null;

  return (
    <>
      <div className="font-poppins bg-secondary">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary to-green-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Kit Pemasaran Digital Alatacraft
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto">
                Toolkit lengkap untuk membantu Anda memasarkan dan menjual produk kerajinan eceng gondok secara online seperti seorang profesional.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {categories.map((category) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-primary">{category.title}</h2>
                    <p className="text-base-content mt-2">{category.description}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {category.resources.map((resource) => (
                      <ResourceCard
                        key={resource.id}
                        icon={resource.icon}
                        title={resource.title}
                        description={resource.description}
                        ctaText={resource.ctaText}
                        tag={resource.tag}
                        onClick={() => setActiveModal(resource.id)}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <ResourceModal
        isOpen={!!activeModal}
        onClose={() => setActiveModal(null)}
        title={currentModalData?.title || ''}
      >
        {currentModalData?.component}
      </ResourceModal>
    </>
  );
};

export default MarketingKitPage;
