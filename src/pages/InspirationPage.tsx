import React from 'react';
import { motion } from 'framer-motion';
import { caseStudies } from '../data/mockData';
import Card from '../components/ui/Card';

const InspirationPage: React.FC = () => {
  return (
    <div className="bg-secondary min-h-screen">
      <section className="bg-gradient-to-br from-primary to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Galeri Inspirasi</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Lihat bagaimana produk Alatacraft mengubah ruang dan menciptakan cerita.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-white h-full">
                  <img src={study.image} alt={study.title} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <span className="text-sm font-semibold text-accent uppercase">{study.industry}</span>
                    <h2 className="text-2xl font-bold text-primary mt-2 mb-4">{study.title}</h2>
                    <p className="text-base-content mb-4">{study.challenge}</p>
                    <p className="italic text-base-content bg-gray-50 p-4 rounded-md border-l-4 border-accent">
                      "{study.testimonial}"
                    </p>
                    <p className="text-right font-semibold mt-2">- {study.client}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InspirationPage;
