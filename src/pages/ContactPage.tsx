import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { CheckCircle, Mail, Phone, MapPin } from 'lucide-react';
import { config } from '../config';

type FormData = {
  name: string;
  email: string;
  city: string;
  message: string;
};

const ContactPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = (data: FormData) => {
    setIsSubmitting(true);
    console.log('Partnership inquiry:', data);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      reset();
    }, 1500);
  };

  return (
    <div className="bg-secondary">
      <section className="bg-gradient-to-br from-primary to-green-800 text-white py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Jadi Mitra Alatacraft</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">Mari tumbuh bersama kami dan bawa keindahan kerajinan lokal ke seluruh Indonesia.</p>
        </motion.div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-lg shadow-xl">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 className="text-3xl font-bold text-primary mb-4">Hubungi Kami</h2>
              <p className="text-base-content mb-8">
                Isi formulir di samping untuk pertanyaan seputar kemitraan, pesanan dalam jumlah besar, atau pertanyaan lainnya. Tim kami akan segera menghubungi Anda.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-base-content">
                  <Mail size={20} className="text-accent"/>
                  <span>mitracraft@unisgu.ac.id</span>
                </div>
                <div className="flex items-center space-x-3 text-base-content">
                  <Phone size={20} className="text-accent"/>
                  <span>+{config.whatsapp.generalInquiry}</span>
                </div>
                <div className="flex items-center space-x-3 text-base-content">
                  <MapPin size={20} className="text-accent"/>
                  <span>Limboto, Gorontalo, Indonesia</span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              {isSuccess ? (
                <div className="text-center bg-green-50 p-8 rounded-lg flex flex-col items-center justify-center h-full">
                  <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold text-primary mb-2">Pesan Terkirim!</h3>
                  <p className="text-base-content">Terima kasih telah menghubungi kami. Tim Alatacraft akan segera merespons pesan Anda.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                    <input type="text" id="name" {...register('name', { required: 'Nama wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent p-3" />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                      <input type="email" id="email" {...register('email', { required: 'Email wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent p-3" />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700">Kota</label>
                      <input type="text" id="city" {...register('city', { required: 'Kota wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent p-3" />
                      {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">Pesan Anda</label>
                    <textarea id="message" rows={4} {...register('message', { required: 'Pesan wajib diisi' })} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-accent focus:border-accent p-3"></textarea>
                    {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                  </div>
                  <div>
                    <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
                      {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
