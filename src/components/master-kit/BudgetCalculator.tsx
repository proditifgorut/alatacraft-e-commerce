import React, { useState, useMemo } from 'react';
import { Sliders, BarChart, MousePointerClick, Target, TrendingUp } from 'lucide-react';

const BudgetCalculator: React.FC = () => {
  const [budget, setBudget] = useState(5000000);
  const [cpc, setCpc] = useState(1500); // Cost Per Click
  const [cvr, setCvr] = useState(2); // Conversion Rate

  const results = useMemo(() => {
    const clicks = budget / cpc;
    const conversions = clicks * (cvr / 100);
    // Assuming CPM (Cost Per Mille) is around Rp 50,000
    const reach = (budget / 50000) * 1000;
    return {
      clicks: Math.round(clicks),
      conversions: Math.round(conversions),
      reach: Math.round(reach)
    };
  }, [budget, cpc, cvr]);

  const formatNumber = (num: number) => new Intl.NumberFormat('id-ID').format(num);
  const formatCurrency = (num: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

  return (
    <div className="bg-gray-50 -m-6 md:-m-8 p-6 md:p-8">
      <p className="text-gray-600 mb-6">Geser slider untuk menyesuaikan dengan estimasi bisnis Anda dan lihat proyeksi hasilnya secara real-time.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6 bg-white p-6 rounded-lg border">
          <div>
            <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">Anggaran Iklan Bulanan</label>
            <input
              type="range"
              id="budget"
              min="1000000"
              max="50000000"
              step="1000000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center text-lg font-bold text-accent mt-2">{formatCurrency(budget)}</div>
          </div>
          <div>
            <label htmlFor="cpc" className="block text-sm font-medium text-gray-700 mb-2">Estimasi Biaya per Klik (CPC)</label>
            <input
              type="range"
              id="cpc"
              min="500"
              max="5000"
              step="100"
              value={cpc}
              onChange={(e) => setCpc(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center text-lg font-bold text-accent mt-2">{formatCurrency(cpc)}</div>
          </div>
          <div>
            <label htmlFor="cvr" className="block text-sm font-medium text-gray-700 mb-2">Estimasi Tingkat Konversi (CVR)</label>
            <input
              type="range"
              id="cvr"
              min="0.5"
              max="10"
              step="0.5"
              value={cvr}
              onChange={(e) => setCvr(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center text-lg font-bold text-accent mt-2">{cvr}%</div>
          </div>
        </div>

        {/* Results Section */}
        <div className="bg-white p-6 rounded-lg border">
          <h4 className="text-xl font-bold text-primary mb-4 flex items-center">
            <BarChart className="w-5 h-5 mr-2 text-accent" />
            Proyeksi Hasil Bulanan
          </h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
              <div className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-3 text-blue-500" />
                <span className="font-medium text-gray-700">Estimasi Jangkauan (Reach)</span>
              </div>
              <span className="text-lg font-bold text-primary">{formatNumber(results.reach)}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
              <div className="flex items-center">
                <MousePointerClick className="w-5 h-5 mr-3 text-green-500" />
                <span className="font-medium text-gray-700">Estimasi Klik</span>
              </div>
              <span className="text-lg font-bold text-primary">{formatNumber(results.clicks)}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
              <div className="flex items-center">
                <Target className="w-5 h-5 mr-3 text-red-500" />
                <span className="font-medium text-gray-700">Estimasi Konversi</span>
              </div>
              <span className="text-lg font-bold text-primary">{formatNumber(results.conversions)}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4 text-center">
            * Angka ini adalah estimasi berdasarkan standar industri dan dapat bervariasi.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BudgetCalculator;
