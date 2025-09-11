import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, Users } from 'lucide-react';

const AboutPage: React.FC = () => {
  const teamMembers = [
    { name: 'Siti Aminah', role: 'Founder & CEO', avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/BC6C25/FFFFFF?text=SA' },
    { name: 'Budi Santoso', role: 'Head of Operations', avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/386641/FFFFFF?text=BS' },
    { name: 'Rina Wulandari', role: 'Lead Designer', avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/BC6C25/FFFFFF?text=RW' },
    { name: 'Agus Purnomo', role: 'Marketing Lead', avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/386641/FFFFFF?text=AP' },
  ];

  return (
    <div className="bg-secondary">
      <section className="bg-gradient-to-br from-primary to-green-800 text-white py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang Alatacraft</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">Merajut Kesejahteraan, Menjaga Alam.</p>
        </motion.div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <img src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/500x600/386641/FFFFFF?text=Pengrajin" alt="Pengrajin Alatacraft" className="rounded-lg shadow-xl" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 className="text-3xl font-bold text-primary mb-4">Cerita Kami</h2>
              <p className="text-base-content mb-4 leading-relaxed">
                Alatacraft lahir dari sebuah keprihatinan dan sebuah mimpi. Kami melihat eceng gondok, yang sering dianggap sebagai gulma, ternyata memiliki potensi luar biasa di tangan para pengrajin terampil. Di sisi lain, kami melihat banyak pengrajin, terutama ibu-ibu di pedesaan, memiliki keahlian luar biasa namun kesulitan memasarkan produk mereka.
              </p>
              <p className="text-base-content leading-relaxed">
                Mimpi kami adalah menjembatani keduanya. Kami mengubah 'masalah' eceng gondok menjadi 'berkah' berupa produk kerajinan yang indah, sekaligus memberdayakan para pengrajin untuk mencapai kemandirian ekonomi. Setiap produk yang Anda beli adalah bagian dari cerita pemberdayaan dan pelestarian lingkungan.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary">Nilai-Nilai Kami</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0 }}>
              <div className="flex justify-center mb-4"><div className="w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center"><Leaf className="w-8 h-8 text-primary" /></div></div>
              <h3 className="text-xl font-bold text-primary mb-2">Ramah Lingkungan</h3>
              <p className="text-base-content">Kami memanfaatkan eceng gondok, membantu menjaga ekosistem perairan, dan mempromosikan gaya hidup berkelanjutan.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
              <div className="flex justify-center mb-4"><div className="w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center"><Heart className="w-8 h-8 text-primary" /></div></div>
              <h3 className="text-xl font-bold text-primary mb-2">Otentik & Buatan Tangan</h3>
              <p className="text-base-content">Setiap produk adalah unik, membawa sentuhan personal dan kehangatan dari tangan-tangan pengrajin terampil.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}>
              <div className="flex justify-center mb-4"><div className="w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center"><Users className="w-8 h-8 text-primary" /></div></div>
              <h3 className="text-xl font-bold text-primary mb-2">Pemberdayaan Komunitas</h3>
              <p className="text-base-content">Kami berkomitmen untuk memberikan harga yang adil dan mendukung kemandirian ekonomi para pengrajin lokal kami.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
