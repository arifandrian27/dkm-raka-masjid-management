
import React from 'react';
import { Package, MapPin, AlertCircle } from 'lucide-react';

const Assets: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Aset & Inventaris</h1>
        <p className="text-slate-500">Daftar kekayaan inventaris Masjid Al-Raka.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { name: 'AC Standing 5PK', qty: 4, loc: 'Ruang Utama', cond: 'Baik' },
          { name: 'Sound System Yamaha', qty: 1, loc: 'Gudang Sound', cond: 'Perbaikan' },
          { name: 'Karpet Turki Grade A', qty: 120, loc: 'Ruang Utama', cond: 'Baik' },
          { name: 'Proyektor Epson', qty: 2, loc: 'Kantor DKM', cond: 'Baik' },
          { name: 'Genset 5000W', qty: 1, loc: 'Area Parkir', cond: 'Rusak' },
        ].map((asset, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                <Package size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">{asset.name}</h3>
                <p className="text-xs text-slate-400">ID: AST-2024-{100 + i}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                  <MapPin size={14} />
                  <span>Lokasi:</span>
                </div>
                <span className="font-semibold text-slate-800">{asset.loc}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-500">
                  <AlertCircle size={14} />
                  <span>Kondisi:</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  asset.cond === 'Baik' ? 'bg-emerald-100 text-emerald-700' : 
                  asset.cond === 'Perbaikan' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                }`}>
                  {asset.cond}
                </span>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xl font-black text-slate-900">{asset.qty} <span className="text-xs font-medium text-slate-400">Unit</span></span>
              <button className="text-xs font-bold text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-lg">Kelola Aset</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assets;
