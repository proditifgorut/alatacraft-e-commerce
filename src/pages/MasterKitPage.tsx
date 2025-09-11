import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Compass, Calculator, Map, Palette, FileText, Video, Facebook, BarChart3, CheckSquare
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

const MasterKitPage: React.FC = () => {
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
        { title: 'Konsep & Hook (3 Detik Pertama)', description: 'Tentukan satu ide utama dan cara menarik perhatian dalam 3 detik pertama.' },
        { title: 'Pencahayaan yang Baik', description: 'Gunakan cahaya alami dari jendela atau ring light. Hindari cahaya dari atas.' },
        { title: 'Audio Jernih', description: 'Gunakan microphone eksternal atau rekam di ruangan yang sunyi.' },
        { title: 'Durasi Singkat (15-30 Detik)', description: 'Sampaikan pesan Anda dengan cepat dan padat.' },
        { title: 'Gunakan Teks/Subtitle', description: 'Banyak orang menonton tanpa suara. Pastikan pesan utama ada di teks.' },
        { title: 'Call-to-Action (CTA) Jelas', description: 'Di akhir video, beritahu penonton apa yang harus dilakukan (misal: "Klik link di bio!").' },
      ]} /> 
    },
    'meta-blueprint': { 
      title: 'Cetak Biru Iklan Facebook & Instagram', 
      component: <Checklist items={[
        { title: 'Setup Business Manager', description: 'Buat akun Meta Business Manager dan hubungkan Halaman Facebook & Akun Instagram.' },
        { title: 'Instalasi Meta Pixel', description: 'Pasang Pixel di website Anda untuk melacak konversi.' },
        { title: 'Verifikasi Domain', description: 'Verifikasi domain website Anda di Business Manager untuk prioritas event.' },
        { title: 'Pilih Objektif Kampanye', description: 'Tentukan tujuan iklan (Awareness, Traffic, Conversion) sesuai funnel.' },
        { title: 'Riset & Tentukan Audiens', description: 'Gunakan Core Audiences, Custom Audiences (dari data Anda), dan Lookalike Audiences.' },
        { title: 'Buat Desain & Copy Iklan', description: 'Gunakan aset dari Master Kit untuk membuat iklan yang menarik.' },
        { title: 'Luncurkan & Pantau', description: 'Mulai kampanye dengan budget kecil, pantau performa dalam 2-3 hari pertama.' },
      ]} /> 
    },
    'tiktok-blueprint': { 
      title: 'Cetak Biru Iklan TikTok', 
      component: <Checklist items={[
        { title: 'Setup TikTok Ads Manager', description: 'Buat akun dan konfigurasikan metode pembayaran.' },
        { title: 'Instalasi TikTok Pixel', description: 'Pasang Pixel di website Anda dengan mode Developer untuk tracking akurat.' },
        { title: 'Riset Tren & Suara', description: 'Gunakan TikTok Creative Center untuk menemukan suara dan hashtag yang sedang tren.' },
        { title: 'Buat Konten Native', description: 'Buat iklan yang tidak terlihat seperti iklan, ikuti format dan gaya video TikTok.' },
        { title: 'Gunakan Spark Ads', description: 'Promosikan konten organik Anda yang sudah ada untuk jangkauan lebih luas.' },
        { title: 'Manfaatkan CTA Interaktif', description: 'Gunakan stiker dan fitur interaktif TikTok untuk meningkatkan engagement.' },
      ]} /> 
    },
    'report-dashboard': { 
      title: 'Dasbor Laporan Universal', 
      component: <div>
        <p className="text-gray-600 mb-4">Ini adalah contoh bagaimana tampilan dasbor laporan universal Anda. Hubungkan data dari Ads Manager untuk melihat semua metrik penting dalam satu tempat yang mudah dibaca.</p>
        <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/800x450/E2E8F0/4A5568?text=Contoh+Dashboard+Laporan" alt="Dashboard Preview" className="rounded-lg w-full" />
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
        { title: 'Review Performa Kampanye', description: 'Identifikasi kampanye, ad set, dan iklan dengan performa terbaik dan terburuk.' },
        { title: 'Matikan Iklan yang Buruk', description: 'Hentikan iklan dengan CPA tinggi atau CTR rendah untuk menghemat budget.' },
        { title: 'Naikkan Budget Iklan yang Bagus', description: 'Alokasikan lebih banyak budget (scale up) ke iklan yang menghasilkan ROI positif.' },
        { title: 'Analisis Frekuensi Iklan', description: 'Jika frekuensi terlalu tinggi (di atas 3-4), ganti materi iklan untuk menghindari ad fatigue.' },
        { title: 'Uji Audiens Baru', description: 'Luncurkan ad set baru dengan targeting audiens yang berbeda (Lookalike atau Interest baru).' },
        { title: 'Uji Materi Iklan Baru', description: 'Lakukan A/B testing dengan gambar, video, atau copywriting yang berbeda.' },
      ]} /> 
    },
  };

  const categories = [
    {
      title: 'Fondasi & Strategi (The "Why")',
      description: 'Bangun fondasi yang kokoh sebelum Anda membelanjakan satu rupiah pun untuk iklan.',
      resources: [
        { id: 'customer-avatar', icon: <Users className="w-6 h-6 text-accent" />, title: 'Worksheet Target Audiens', description: 'Definisikan pelanggan ideal Anda secara mendetail.', ctaText: 'Buka Worksheet', tag: 'Interaktif' },
        { id: 'usp-guide', icon: <Compass className="w-6 h-6 text-accent" />, title: 'Panduan Menentukan USP', description: 'Rumuskan apa yang membuat produk Anda unik dan lebih baik dari pesaing.', ctaText: 'Lihat Panduan', tag: 'Panduan' },
        { id: 'budget-calculator', icon: <Calculator className="w-6 h-6 text-accent" />, title: 'Kalkulator Anggaran Iklan', description: 'Dapatkan proyeksi realistis untuk reach, clicks, dan konversi.', ctaText: 'Gunakan Kalkulator', tag: 'Interaktif' },
        { id: 'funnel-map', icon: <Map className="w-6 h-6 text-accent" />, title: 'Peta Strategi Funnel Iklan', description: 'Visualisasi jenis iklan untuk setiap tahap customer journey.', ctaText: 'Lihat Peta', tag: 'Visual' },
      ],
    },
    {
      title: 'Aset Kreatif Siap Pakai (The "What")',
      description: 'Hemat waktu dan tenaga dengan template dan formula yang sudah terbukti.',
      resources: [
        { id: 'canva-templates', icon: <Palette className="w-6 h-6 text-accent" />, title: '50+ Template Desain Canva', description: 'Template siap edit untuk berbagai format iklan.', ctaText: 'Lihat Preview', tag: 'Canva' },
        { id: 'copywriting-formulas', icon: <FileText className="w-6 h-6 text-accent" />, title: 'Bank Formula Copywriting', description: 'Formula copywriting plug-and-play seperti AIDA & PAS.', ctaText: 'Lihat Formula', tag: 'Template' },
        { id: 'vertical-video-checklist', icon: <Video className="w-6 h-6 text-accent" />, title: 'Checklist Video Vertikal', description: 'Panduan membuat video iklan efektif (TikTok & Reels).', ctaText: 'Lihat Checklist', tag: 'Checklist' },
      ],
    },
    {
      title: 'Cetak Biru Teknis per Platform (The "How")',
      description: 'Panduan langkah-demi-langkah untuk eksekusi teknis yang bebas pusing.',
      resources: [
        { id: 'meta-blueprint', icon: <Facebook className="w-6 h-6 text-accent" />, title: 'Cetak Biru Iklan Meta', description: 'Checklist A-Z untuk kampanye Facebook & Instagram.', ctaText: 'Lihat Cetak Biru', tag: 'Checklist' },
        { id: 'tiktok-blueprint', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent"><path d="M16.482 7.301a2.62 2.62 0 0 0-2.22-2.22c-1.13-.25-2.4-.42-3.26-.42-.86 0-2.13.17-3.26.42a2.62 2.62 0 0 0-2.22 2.22c-.25 1.13-.42 2.4-.42 3.26s.17 2.13.42 3.26a2.62 2.62 0 0 0 2.22 2.22c1.13.25 2.4.42 3.26.42.86 0 2.13-.17 3.26-.42a2.62 2.62 0 0 0 2.22-2.22c.25-1.13.42-2.4.42-3.26s-.17-2.13-.42-3.26Z"/><path d="M11.25 8.82v6.36a1.59 1.59 0 0 0 1.59 1.59h.03a1.59 1.59 0 0 0 1.59-1.59V8.82"/></svg>, title: 'Cetak Biru Iklan TikTok', description: 'Panduan cepat setup dan strategi iklan native di TikTok.', ctaText: 'Lihat Cetak Biru', tag: 'Panduan' },
      ],
    },
    {
      title: 'Analitik & Optimasi (The "Improvement")',
      description: 'Belajar membaca data untuk memisahkan Anda dari para amatir.',
      resources: [
        { id: 'report-dashboard', icon: <BarChart3 className="w-6 h-6 text-accent" />, title: 'Dasbor Laporan Universal', description: 'Template untuk melihat metrik penting dalam satu tampilan.', ctaText: 'Lihat Contoh', tag: 'Template' },
        { id: 'optimization-checklist', icon: <CheckSquare className="w-6 h-6 text-accent" />, title: 'Checklist Optimasi Mingguan', description: 'Tugas mingguan untuk meningkatkan performa iklan.', ctaText: 'Lihat Checklist', tag: 'Checklist' },
      ],
    },
  ];

  const currentModalData = activeModal ? resourcesData[activeModal as keyof typeof resourcesData] : null;

  return (
    <>
      <div className="font-poppins bg-gray-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary to-gray-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                MASTER KIT ADS DIGITAL MARKETING
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Toolkit terlengkap untuk meluncurkan, mengelola, dan mengoptimalkan iklan sosial media Anda seperti seorang profesional.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {categories.map((category, catIndex) => (
                <motion.div
                  key={catIndex}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold text-primary">{category.title}</h2>
                    <p className="text-gray-600 mt-2">{category.description}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {category.resources.map((resource, resIndex) => (
                      <ResourceCard
                        key={resIndex}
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

export default MasterKitPage;
