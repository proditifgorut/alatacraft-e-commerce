import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import { ArrowRight } from 'lucide-react';

const BlogPage: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: '5 Cara Kreatif Menggunakan Keranjang Eceng Gondok di Rumah Anda',
      category: 'Dekorasi',
      date: '15 Juli 2025',
      excerpt: 'Bosan dengan penyimpanan yang itu-itu saja? Temukan cara mengubah keranjang anyam menjadi elemen dekorasi yang fungsional dan estetik.',
      image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250/BC6C25/FFFFFF?text=Inspirasi+Keranjang',
    },
    {
      id: 2,
      title: 'Dari Gulma Menjadi Berkah: Kisah di Balik Anyaman Eceng Gondok',
      category: 'Cerita',
      date: '10 Juli 2025',
      excerpt: 'Selami lebih dalam bagaimana tanaman yang dianggap pengganggu ini diubah menjadi karya seni bernilai tinggi oleh para pengrajin kami.',
      image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250/386641/FFFFFF?text=Proses+Anyam',
    },
    {
      id: 3,
      title: 'Panduan Merawat Produk Kerajinan Agar Awet dan Tetap Cantik',
      category: 'Tips',
      date: '5 Juli 2025',
      excerpt: 'Produk buatan tangan butuh perawatan khusus. Ikuti langkah-langkah mudah ini untuk menjaga produk Alatacraft Anda tetap prima.',
      image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250/BC6C25/FFFFFF?text=Perawatan+Produk',
    },
    {
      id: 4,
      title: 'Mengenal Ibu Wati, Sosok di Balik Tas Tangan Terlaris Kami',
      category: 'Pengrajin',
      date: '1 Juli 2025',
      excerpt: 'Setiap anyaman memiliki cerita. Kenali lebih dekat salah satu pengrajin andalan kami dan semangatnya dalam berkarya.',
      image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250/386641/FFFFFF?text=Ibu+Wati',
    },
  ];

  return (
    <div className="bg-secondary min-h-screen">
      <section className="bg-gradient-to-br from-primary to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog Alatacraft</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Tips, cerita, dan inspirasi seputar dunia kerajinan dan gaya hidup berkelanjutan.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/blog/${post.id}`}>
                  <Card className="h-full flex flex-col bg-white">
                    <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-center text-sm text-gray-500 mb-2">
                        <span>{post.category}</span>
                        <span>{post.date}</span>
                      </div>
                      <h2 className="text-xl font-bold text-primary mb-3 flex-grow">{post.title}</h2>
                      <p className="text-base-content mb-4">{post.excerpt}</p>
                      <div className="mt-auto text-accent font-semibold flex items-center">
                        Baca Selengkapnya <ArrowRight className="w-4 h-4 ml-2" />
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
