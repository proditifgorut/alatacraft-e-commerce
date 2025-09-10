import React from 'react';

const TemplateCard = ({ text, size, bgColor = 'bg-gray-200' }: { text: string, size: string, bgColor?: string }) => (
  <div className={`${bgColor} rounded-lg flex items-center justify-center p-4 aspect-square`}>
    <div className="text-center">
      <p className="font-bold text-gray-700">{text}</p>
      <p className="text-sm text-gray-500">{size}</p>
    </div>
  </div>
);

const CanvaTemplatesPreview: React.FC = () => {
  return (
    <div className="space-y-6">
      <p className="text-gray-600">Dapatkan akses ke 50+ template desain estetik siap pakai di Canva. Dirancang khusus untuk mempromosikan produk kerajinan dan home decor.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <TemplateCard text="New Arrival" size="1080x1080" bgColor="bg-green-100" />
        <TemplateCard text="Behind the Scene" size="1080x1920" bgColor="bg-orange-100" />
        <TemplateCard text="Testimonial" size="1080x1080" bgColor="bg-blue-100" />
        <TemplateCard text="Product Feature" size="1080x1920" bgColor="bg-yellow-100" />
        <TemplateCard text="Meet the Artisan" size="1080x1080" bgColor="bg-purple-100" />
        <TemplateCard text="Limited Offer" size="1080x1080" bgColor="bg-red-100" />
        <TemplateCard text="Tips & Tricks" size="1080x1920" bgColor="bg-teal-100" />
        <TemplateCard text="Quote" size="1080x1080" bgColor="bg-indigo-100" />
      </div>
      <div className="text-center mt-6">
        <a href="#" target="_blank" rel="noopener noreferrer" className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
          Buka 50+ Template di Canva
        </a>
      </div>
    </div>
  );
};

export default CanvaTemplatesPreview;
