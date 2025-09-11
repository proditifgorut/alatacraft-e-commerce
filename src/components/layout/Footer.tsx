import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle, Mail, Phone, MapPin, Leaf } from 'lucide-react';
import { config } from '../../config';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Leaf className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold font-poppins">Alatacraft</h3>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Memberdayakan mitra untuk sukses memasarkan kerajinan eceng gondok ke seluruh Indonesia.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Jelajahi</h4>
            <ul className="space-y-2">
              <li><Link to="/katalog-produk" className="text-gray-300 hover:text-accent transition-colors">Katalog Produk</Link></li>
              <li><Link to="/inspirasi" className="text-gray-300 hover:text-accent transition-colors">Inspirasi</Link></li>
              <li><Link to="/tentang-kami" className="text-gray-300 hover:text-accent transition-colors">Tentang Kami</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Untuk Mitra</h4>
            <ul className="space-y-2">
              <li><Link to="/kit-pemasaran" className="text-gray-300 hover:text-accent transition-colors">Kit Pemasaran</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-accent transition-colors">Blog</Link></li>
              <li><Link to="/jadi-mitra" className="text-gray-300 hover:text-accent transition-colors">Jadi Mitra</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone size={16} />
                <span className="text-gray-300">+{config.whatsapp.generalInquiry}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} />
                <span className="text-gray-300">mitracraft@unisgu.ac.id</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={16} />
                <span className="text-gray-300">Limboto, Gorontalo, Indonesia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2025 Alatacraft. Bersama Membangun Usaha.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-300 hover:text-accent text-sm transition-colors">Kebijakan Privasi</Link>
              <Link to="/terms" className="text-gray-300 hover:text-accent text-sm transition-colors">Syarat & Ketentuan</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
