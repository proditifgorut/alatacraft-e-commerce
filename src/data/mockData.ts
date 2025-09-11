import { CaseStudy, Product, Testimonial } from '../types';

export const products: Product[] = [
  {
    id: 'prod-1',
    title: 'Tas Tangan Serbaguna',
    description: 'Tas tangan klasik dari anyaman eceng gondok, ideal untuk kegiatan sehari-hari. Ringan namun kuat menampung barang esensial Anda.',
    price: 185000,
    category: 'tas',
    image: 'public/img/tastanganserbaguna1.jpg',
    features: ['100% Eceng Gondok Alami', 'Desain Klasik & Abadi', 'Ringan dan Kuat'],
    popular: true,
  },
  {
    id: 'prod-2',
    title: 'Wadah Serbaguna Mini',
    description: 'Wadah kecil yang cantik untuk menyimpan kunci, perhiasan, atau pernak-pernik kecil lainnya di meja Anda.',
    price: 85000,
    category: 'dekorasi',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/386641/FFFFFF?text=Wadah+Mini',
    features: ['Ukuran 15x15 cm', 'Anyaman Rapi dan Detail', 'Multifungsi'],
  },
  {
    id: 'prod-3',
    title: 'Keranjang Belanja Ramah Lingkungan',
    description: 'Alternatif gaya untuk kantong plastik. Keranjang belanja yang kuat, luas, dan ramah lingkungan untuk kebutuhan harian Anda.',
    price: 210000,
    category: 'tas',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/BC6C25/FFFFFF?text=Keranjang+Belanja',
    features: ['Kapasitas Besar', 'Handle Kuat dan Nyaman', 'Stylish dan Etnik'],
    popular: true,
  },
  {
    id: 'prod-4',
    title: 'Kotak Penyimpanan Serbaguna',
    description: 'Kotak penyimpanan dengan tutup untuk merapikan buku, mainan, atau pakaian. Desainnya yang cantik membuatnya tak perlu disembunyikan.',
    price: 195000,
    category: 'dekorasi',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/386641/FFFFFF?text=Kotak+Simpan',
    features: ['Termasuk Tutup Anyam', 'Dapat Ditumpuk (Stackable)', 'Rangka Kokoh'],
  },
  {
    id: 'prod-5',
    title: 'Vas Bunga Anyam',
    description: 'Vas bunga kering yang memberikan sentuhan rustik dan natural pada dekorasi rumah atau kantor Anda.',
    price: 99000,
    category: 'dekorasi',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/BC6C25/FFFFFF?text=Vas+Bunga',
    features: ['Ideal untuk Bunga Kering', 'Desain Leher Botol Unik', 'Tinggi 25 cm'],
  },
  {
    id: 'prod-6',
    title: 'Dompet Eceng Gondok',
    description: 'Dompet simpel dan etnik untuk menyimpan koin, kartu, atau uang tunai. Pas di saku dan terasa unik di tangan.',
    price: 79000,
    category: 'fashion',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/386641/FFFFFF?text=Dompet',
    features: ['Penutup Ritsleting Aman', 'Ringan dan Kompak', 'Ukuran Saku'],
  },
  {
    id: 'prod-7',
    title: 'Tempat Tisu Anyam',
    description: 'Ubah kotak tisu biasa menjadi bagian dari dekorasi yang indah dengan tempat tisu dari anyaman eceng gondok ini.',
    price: 115000,
    category: 'dekorasi',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/BC6C25/FFFFFF?text=Tempat+Tisu',
    features: ['Ukuran Standar Kotak Tisu', 'Dasar Terbuka, Mudah Diisi Ulang', 'Finishing Halus dan Rapi'],
    popular: true,
  },
  {
    id: 'prod-8',
    title: 'Keranjang Buah Meja',
    description: 'Sajikan buah-buahan segar dengan lebih estetik di meja makan atau dapur Anda menggunakan keranjang anyam ini.',
    price: 145000,
    category: 'dapur',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/386641/FFFFFF?text=Keranjang+Buah',
    features: ['Diameter 30 cm', 'Desain Terbuka untuk Sirkulasi Udara', 'Alas Datar yang Stabil'],
  },
  {
    id: 'prod-9',
    title: 'Tas Fashion Anyam “Alata Handmade”',
    description: 'Tas fashion premium kualitas ekspor, memadukan anyaman eceng gondok presisi dengan detail kulit asli yang mewah.',
    price: 475000,
    originalPrice: 575000,
    category: 'fashion',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/BC6C25/FFFFFF?text=Tas+Fashion',
    features: ['Kualitas Ekspor Terjamin', 'Handle dari Kulit Sapi Asli', 'Furing Kain Suede Premium', 'Desain Eksklusif Alatacraft'],
    popular: true,
  },
  {
    id: 'prod-10',
    title: 'Tote Bag Ramah Lingkungan',
    description: 'Tote bag yang luas dan stylish, cukup untuk membawa laptop 14 inch dan semua keperluan harian Anda dengan gaya yang ramah lingkungan.',
    price: 310000,
    category: 'tas',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/386641/FFFFFF?text=Tote+Bag',
    features: ['Muat Laptop hingga 14 inch', 'Dilengkapi Saku Dalam Beritsleting', 'Desain Minimalis Modern'],
  },
  {
    id: 'prod-11',
    title: 'Keranjang Laundry Anyam Besar',
    description: 'Keranjang laundry berkapasitas besar yang tidak perlu disembunyikan. Menjadi bagian dari dekorasi kamar tidur atau kamar mandi Anda.',
    price: 390000,
    category: 'dekorasi',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/BC6C25/FFFFFF?text=Keranjang+Laundry',
    features: ['Kapasitas 75 Liter', 'Handle Kuat untuk Mudah Dipindahkan', 'Termasuk Tutup Anyam'],
  },
  {
    id: 'prod-12',
    title: 'Storage Box Lipat Anyam',
    description: 'Set kotak penyimpanan premium yang dapat dilipat saat tidak digunakan. Solusi cerdas untuk merapikan ruangan dengan hemat tempat.',
    price: 275000,
    category: 'dekorasi',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/386641/FFFFFF?text=Storage+Box',
    features: ['Hemat Tempat Saat Disimpan', 'Rangka Kawat Baja Kokoh', 'Set Isi 2 (Besar & Kecil)'],
    popular: true,
  },
  {
    id: 'prod-13',
    title: 'Decorative Basket (Keranjang Dekoratif)',
    description: 'Keranjang estetik dengan desain bohemian, sempurna sebagai cover pot tanaman indoor atau untuk menyimpan selimut di ruang keluarga.',
    price: 225000,
    category: 'dekorasi',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x400/BC6C25/FFFFFF?text=Decorative+Basket',
    features: ['Desain Bohemian dengan Rumbai', 'Diameter 25 cm, Tinggi 25 cm', 'Dilapisi Plastik di Bagian Dalam'],
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'Konten Iklan untuk Cafe Bohemian',
    client: 'Kopi Senja Cafe',
    platform: 'instagram',
    industry: 'Food & Beverage',
    challenge: 'Menciptakan suasana cafe yang unik, hangat, dan Instagrammable dengan budget terbatas.',
    solution: 'Menggunakan Keranjang Dekoratif sebagai pot tanaman, Tudung Saji di area display, dan Vas Bunga di setiap meja.',
    results: [
      {
        metric: 'Mentions di IG Story',
        before: '10/hari',
        after: '150+/hari',
        improvement: '+1400%'
      },
      {
        metric: 'Pengunjung Baru',
        before: 'Rata-rata',
        after: 'Naik 60%',
        improvement: '+60%'
      },
    ],
    testimonial: 'Dekorasi dari Alatacraft benar-benar mengubah atmosfer cafe kami. Setiap sudut jadi spot foto favorit pelanggan!',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x300/386641/FFFFFF?text=Inspirasi+Cafe'
  },
  {
    id: '2',
    title: 'Meningkatkan Omzet Reseller via TikTok Ads',
    client: 'Ibu Rina - Mitra Alatacraft',
    platform: 'tiktok',
    industry: 'Reseller & UMKM',
    challenge: 'Kesulitan memasarkan produk kerajinan tangan secara online dan bersaing dengan produk pabrikan.',
    solution: 'Menggunakan Kit Pemasaran Digital dari Alatacraft, terutama template Canva dan formula copywriting untuk membuat konten TikTok dan Instagram Reels.',
    results: [
      {
        metric: 'Penjualan Bulanan',
        before: 'Rp 2 Juta',
        after: 'Rp 15 Juta',
        improvement: '+650%'
      },
      {
        metric: 'Engagement Rate',
        before: '1.2%',
        after: '7.5%',
        improvement: '+525%'
      },
    ],
    testimonial: 'Kit Pemasaran dari Alatacraft sangat membantu! Saya jadi tahu cara membuat konten yang menjual. Omzet saya naik drastis!',
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x300/386641/FFFFFF?text=Inspirasi+Reseller'
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rina Wulandari',
    company: 'Mitra Alatacraft, Surabaya',
    role: 'Wirausahawan',
    content: 'Awalnya saya hanya jual ke tetangga. Setelah ikut program Alatacraft, saya berani pasang iklan di Instagram. Sekarang pesanan datang dari luar pulau! Omzet naik 5x lipat.',
    avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/BC6C25/FFFFFF?text=RW',
    rating: 5
  },
  {
    id: '2',
    name: 'Budi Santoso',
    company: 'Mitra Alatacraft, Bandung',
    role: 'Pensiunan Produktif',
    content: 'Saya gaptek, tapi pelatihan analitiknya mudah dipahami. Saya jadi tahu iklan mana yang bagus dan mana yang harus dimatikan. Budget iklan jadi efisien!',
    avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/BC6C25/FFFFFF?text=BS',
    rating: 5
  },
  {
    id: '3',
    name: 'Siti Aminah',
    company: 'Mitra Alatacraft, Limboto',
    role: 'Ibu Rumah Tangga',
    content: 'Template kontennya sangat membantu! Saya tidak perlu pusing mikirin desain, tinggal edit sedikit dan posting. Produk jadi terlihat lebih profesional dan menarik.',
    avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100/BC6C25/FFFFFF?text=SA',
    rating: 5
  }
];

export const clientLogos = [
  'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/150x80/EAE7E2/62564E?text=Mitra+Jaya',
  'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/150x80/EAE7E2/62564E?text=Berkah+Craft',
  'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/150x80/EAE7E2/62564E?text=Rumah+Anyam',
  'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/150x80/EAE7E2/62564E?text=Natura+Kreasi',
  'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/150x80/EAE7E2/62564E?text=Eco+Seller',
  'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/150x80/EAE7E2/62564E?text=Craft+Preneur'
];
