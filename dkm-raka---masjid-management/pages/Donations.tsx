
import React from 'react';
import { Heart, CreditCard, ExternalLink } from 'lucide-react';

const Donations: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Program Donasi</h1>
          <p className="text-slate-500">Kampanye penggalangan dana aktif untuk pembangunan dan sosial.</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-100">
          Buat Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {[
          { title: 'Pembangunan Menara Masjid', current: 75000000, target: 150000000, contributors: 124, img: 'https://picsum.photos/seed/masjid1/600/400' },
          { title: 'Santunan Anak Yatim Tahunan', current: 15400000, target: 20000000, contributors: 45, img: 'https://picsum.photos/seed/masjid2/600/400' },
        ].map((campaign, i) => (
          <div key={i} className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm flex flex-col md:flex-row h-full">
            <img src={campaign.img} alt={campaign.title} className="w-full md:w-48 object-cover" />
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-black text-slate-800 text-xl leading-tight max-w-[200px]">{campaign.title}</h3>
                <div className="p-2 bg-pink-50 text-pink-500 rounded-xl">
                  <Heart size={20} fill="currentColor" />
                </div>
              </div>
              <div className="space-y-4 mb-8">
                <div className="relative w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full"
                    style={{ width: `${(campaign.current / campaign.target) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-bold text-slate-900">Rp {(campaign.current / 1000000).toFixed(1)} jt <span className="text-slate-400 font-medium">terkumpul</span></span>
                  <span className="font-bold text-slate-400">Target: Rp {(campaign.target / 1000000).toFixed(1)} jt</span>
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between">
                <div className="text-xs text-slate-500 font-medium">
                  <span className="font-bold text-emerald-600">{campaign.contributors}</span> Donatur telah bergabung
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:bg-emerald-50 px-4 py-2 rounded-xl transition-colors">
                  Detail <ExternalLink size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Donations;
