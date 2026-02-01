
import React from 'react';
import { Search, UserPlus } from 'lucide-react';

const JamaahPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Data Jamaah</h1>
          <p className="text-slate-500">Informasi database penduduk sekitar Masjid.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 shadow-lg shadow-emerald-100">
          <UserPlus size={18} /> Tambah Jamaah
        </button>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            placeholder="Cari nama, alamat, atau nomor telepon..." 
            className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Bpk. Herman Susanto', address: 'Jl. Melati No. 45', phone: '0812-3456-7890', status: 'Donatur Tetap' },
          { name: 'Ibu Fatimah', address: 'Jl. Mawar No. 12', phone: '0813-9876-5432', status: 'Jamaah Aktif' },
          { name: 'Sdr. Rizky', address: 'Blok C2 No. 8', phone: '0857-1122-3344', status: 'Pemuda Masjid' },
          { name: 'Bpk. Dr. H. Slamet', address: 'Jl. Anggrek No. 1', phone: '0821-4455-6677', status: 'Sesepuh' },
        ].map((jamaah, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 font-bold text-lg">
                {jamaah.name[0]}
              </div>
              <span className="text-[10px] font-bold px-2 py-1 bg-emerald-50 text-emerald-600 rounded-full uppercase">
                {jamaah.status}
              </span>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">{jamaah.name}</h3>
            <p className="text-sm text-slate-500 mb-4">{jamaah.address}</p>
            <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs text-slate-400 font-medium">
              <span>{jamaah.phone}</span>
              <button className="text-emerald-600 hover:underline">Detail Profil</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JamaahPage;
