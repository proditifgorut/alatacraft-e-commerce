import React, { useState } from 'react';

const CopywritingFormulas: React.FC = () => {
  const [activeTab, setActiveTab] = useState('AIDA');

  const formulas = {
    AIDA: {
      title: 'AIDA (Attention, Interest, Desire, Action)',
      steps: [
        { name: 'Attention', description: 'Tarik perhatian dengan visual produk yang menawan.' },
        { name: 'Interest', description: 'Ceritakan kisah di balik produk (misal: dibuat oleh pengrajin lokal, bahan ramah lingkungan).' },
        { name: 'Desire', description: 'Bantu audiens membayangkan produk di rumah mereka, ciptakan suasana hangat dan nyaman.' },
        { name: 'Action', description: 'Ajak mereka untuk "Miliki Sekarang" atau "Lihat Detail Koleksi".' },
      ],
      example: {
        industry: 'Dekorasi Rumah',
        headline: 'Sentuhan Alam di Sudut Ruangan Anda.',
        attention: '(Gambar close-up detail anyaman keranjang yang estetik)',
        interest: 'Bukan sekadar keranjang. Ini adalah karya seni yang dianyam tangan oleh para ibu di desa Ciptagelar, dari eceng gondok yang dipanen untuk menjaga kebersihan danau.',
        desire: 'Bayangkan keranjang "Agung" ini menyimpan selimut hangat di samping sofa Anda, menambah sentuhan natural yang menenangkan setiap kali Anda bersantai.',
        action: 'Hadirkan kehangatan ini ke rumah Anda. Klik "Beli Sekarang" untuk adopsi karya mereka.',
      },
    },
    PAS: {
      title: 'PAS (Problem, Agitate, Solution)',
      steps: [
        { name: 'Problem', description: 'Sebutkan masalah umum yang dihadapi target audiens (misal: rumah terasa kaku, bosan dengan dekorasi pabrikan).' },
        { name: 'Agitate', description: 'Perburuk masalah tersebut (misal: membuat rumah tidak nyaman, tidak personal).' },
        { name: 'Solution', description: 'Tawarkan produk kerajinan Anda sebagai solusi yang memberikan karakter dan kehangatan.' },
      ],
      example: {
        industry: 'Fashion',
        headline: 'Tas Lebaran Gitu-Gitu Aja?',
        attention: 'Cari tas untuk acara spesial tapi modelnya pasaran semua?',
        interest: 'Jangan sampai penampilan istimewa Anda dirusak oleh tas yang biasa saja. Tas pabrikan seringkali tidak memiliki cerita dan karakter.',
        desire: 'Tas anyam "Seruni" dari Alatacraft adalah solusinya. Setiap anyaman dibuat dengan tangan, memberikan sentuhan otentik yang tidak akan Anda temukan di tempat lain. Tampil beda dan dukung pengrajin lokal sekaligus.',
        action: 'Stok sangat terbatas karena proses handmade. Amankan tas "Seruni" Anda sekarang!',
      },
    },
  };

  const currentFormula = formulas[activeTab as keyof typeof formulas];

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-6">
          {Object.keys(formulas).map(key => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === key
                  ? 'border-accent text-accent'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {formulas[key as keyof typeof formulas].title}
            </button>
          ))}
        </nav>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {currentFormula.steps.map(step => (
            <div key={step.name}>
              <h4 className="font-bold text-primary">{step.name}</h4>
              <p className="text-gray-600 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="bg-white p-4 rounded-lg border">
          <h4 className="font-bold text-primary mb-2">Contoh: Industri {currentFormula.example.industry}</h4>
          <div className="space-y-2 text-sm text-gray-700 italic">
            <p><strong>Headline:</strong> {currentFormula.example.headline}</p>
            <p><strong>(A)ttention:</strong> {currentFormula.example.attention}</p>
            <p><strong>(I)nterest:</strong> {currentFormula.example.interest}</p>
            <p><strong>(D)esire:</strong> {currentFormula.example.desire}</p>
            <p><strong>(A)ction:</strong> {currentFormula.example.action}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CopywritingFormulas;
