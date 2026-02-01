
import React from 'react';
import { HandHeart, PieChart, Info } from 'lucide-react';

const ZiswafPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="bg-emerald-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} className="text-emerald-400" /> Program Ramadhan 1445H
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">Pengelolaan Zakat, Infaq, Shadaqah & Waqf</h1>
          <p className="text-emerald-100 text-lg opacity-80 mb-8 leading-relaxed">Kelola penyaluran dana umat secara tepat sasaran, akuntabel, dan transparan untuk kemaslahatan umat.</p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-emerald-900/40 transition-all">Penerimaan Baru</button>
            <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3 rounded-2xl font-bold transition-all">Laporan Penyaluran</button>
          </div>
        </div>
        <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-emerald-800/50 to-transparent hidden lg:block"></div>
        <HandHeart className="absolute -bottom-10 -right-10 text-emerald-800/30" size={300} strokeWidth={1} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Zakat Fitrah', amount: 'Rp 4.500.000', icon: '🤲', color: 'border-blue-100' },
          { label: 'Zakat Maal', amount: 'Rp 12.800.000', icon: '💰', color: 'border-emerald-100' },
          { label: 'Waqf Qur\'an', amount: 'Rp 3.200.000', icon: '📖', color: 'border-purple-100' },
          { label: 'Infaq Ramadhan', amount: 'Rp 8.750.000', icon: '🌙', color: 'border-amber-100' },
        ].map((item, i) => (
          <div key={i} className={`bg-white p-6 rounded-3xl border ${item.color} shadow-sm`}>
            <div className="text-3xl mb-4">{item.icon}</div>
            <h3 className="text-slate-500 text-sm font-semibold">{item.label}</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{item.amount}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Sparkles = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
    <path d="M5 3v4"></path>
    <path d="M19 17v4"></path>
    <path d="M3 5h4"></path>
    <path d="M17 19h4"></path>
  </svg>
);

export default ZiswafPage;
