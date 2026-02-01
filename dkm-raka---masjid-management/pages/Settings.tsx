
import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { Save, RefreshCcw, Layout, Image as ImageIcon } from 'lucide-react';

const Settings: React.FC = () => {
  const context = useContext(AppContext);
  const [form, setForm] = useState(context?.settings || { name: '', logo: '', theme: 'light' });

  const handleSave = () => {
    if (confirm('Simpan perubahan pengaturan masjid?')) {
      context?.setSettings(form as any);
      alert('Pengaturan berhasil disimpan!');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">Pengaturan Sistem</h1>
        <p className="text-slate-500">Sesuaikan identitas dan tampilan aplikasi Masjid Anda.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-xl space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800 dark:text-slate-200">
              <Layout size={20} className="text-emerald-600" /> Identitas Masjid
            </h2>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Nama Masjid</label>
              <input 
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 dark:text-white" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Logo Singkat (Inisial)</label>
              <input 
                value={form.logo}
                maxLength={2}
                onChange={(e) => setForm({...form, logo: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 dark:text-white uppercase" 
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-800 dark:text-slate-200">
              <ImageIcon size={20} className="text-emerald-600" /> Tampilan Default
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setForm({...form, theme: 'light'})}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${form.theme === 'light' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/10' : 'border-slate-100 dark:border-slate-700'}`}
              >
                <div className="w-12 h-8 bg-white border border-slate-200 rounded"></div>
                <span className="text-sm font-bold">Terang</span>
              </button>
              <button 
                onClick={() => setForm({...form, theme: 'dark'})}
                className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${form.theme === 'dark' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/10' : 'border-slate-100 dark:border-slate-700'}`}
              >
                <div className="w-12 h-8 bg-slate-900 rounded"></div>
                <span className="text-sm font-bold">Gelap</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t dark:border-slate-700 flex justify-end gap-3">
          <button className="flex items-center gap-2 px-6 py-3 text-slate-500 font-bold hover:text-emerald-600 transition-colors">
            <RefreshCcw size={18} /> Reset Data
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-100 dark:shadow-none hover:bg-emerald-700 transition-all"
          >
            <Save size={18} /> Simpan Pengaturan
          </button>
        </div>
      </div>

      <div className="bg-emerald-900 rounded-3xl p-8 text-white">
        <h3 className="text-lg font-bold mb-2">Integrasi Google Sheets</h3>
        <p className="text-emerald-100 text-sm mb-6 opacity-80 leading-relaxed">Aktifkan sinkronisasi otomatis ke Google Spreadsheet untuk backup data dan laporan eksternal.</p>
        <div className="space-y-4">
          <input 
            placeholder="https://script.google.com/macros/s/..." 
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 placeholder-white/30"
          />
          <button className="px-6 py-2 bg-emerald-500 rounded-lg text-sm font-bold">Cek Koneksi</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
