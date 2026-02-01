
import React, { useState, useEffect, useContext } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Download, Filter, Plus, Trash2, X, Save, TrendingUp, TrendingDown } from 'lucide-react';
import { AppContext } from '../App';
import { FinanceRecord } from '../types';
import { loadData, saveData } from '../services/dataService';

const Finance: React.FC = () => {
  const context = useContext(AppContext);
  const isAdmin = context?.role === 'ADMIN';

  const [records, setRecords] = useState<FinanceRecord[]>(loadData('finance_records', [
    { id: '1', date: '2024-05-24', description: 'Infaq Kotak Jumat', category: 'Infaq', type: 'INCOME', amount: 4500000 },
    { id: '2', date: '2024-05-23', description: 'Biaya Listrik', category: 'Operasional', type: 'EXPENSE', amount: 1200000 },
  ]));

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<FinanceRecord | null>(null);

  useEffect(() => saveData('finance_records', records), [records]);

  const addOrUpdateRecord = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const amount = parseFloat(formData.get('amount') as string);
    const record: FinanceRecord = {
      id: editingRecord?.id || Date.now().toString(),
      date: formData.get('date') as string,
      description: formData.get('description') as string,
      category: formData.get('category') as string,
      type: formData.get('type') as any,
      amount: amount
    };

    if (confirm('Konfirmasi simpan data keuangan ini?')) {
      if (editingRecord) {
        setRecords(records.map(r => r.id === editingRecord.id ? record : r));
      } else {
        setRecords([record, ...records]);
      }
      setModalOpen(false);
      setEditingRecord(null);
    }
  };

  const deleteRecord = (id: string) => {
    if (confirm('Hapus transaksi ini secara permanen?')) {
      setRecords(records.filter(r => r.id !== id));
    }
  };

  const barData = [
    { name: 'Mei', value: records.filter(r => r.type === 'INCOME').reduce((acc, curr) => acc + curr.amount, 0) },
    // Mock other months for visual consistency
    { name: 'Jan', value: 4500000 }, { name: 'Feb', value: 5200000 }, { name: 'Mar', value: 3800000 }, { name: 'Apr', value: 6100000 },
  ].sort((a, b) => 0); // Keep order for chart

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Manajemen Keuangan</h1>
          <p className="text-slate-500">Transparansi arus kas Masjid Al-Raka secara real-time.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border dark:border-slate-700 rounded-xl font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Download size={18} /> Ekspor PDF
          </button>
          {isAdmin && (
            <button 
              onClick={() => { setEditingRecord(null); setModalOpen(true); }}
              className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 dark:shadow-none"
            >
              <Plus size={18} /> Transaksi Baru
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm">
          <h2 className="text-lg font-black text-slate-800 dark:text-white mb-8">Ikhtisar Pemasukan</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc', opacity: 0.1}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'Mei' ? '#10b981' : '#e2e8f0'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-emerald-600 rounded-[2.5rem] p-8 text-white flex flex-col justify-between shadow-xl">
           <div>
              <p className="text-emerald-100 text-xs font-bold uppercase tracking-widest mb-2">Total Saldo Kas</p>
              <h3 className="text-4xl font-black">Rp {records.reduce((acc, r) => r.type === 'INCOME' ? acc + r.amount : acc - r.amount, 0).toLocaleString('id-ID')}</h3>
           </div>
           <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-400 rounded-lg text-emerald-900"><TrendingUp size={16}/></div>
                    <span className="text-sm font-bold">Pemasukan</span>
                 </div>
                 <span className="text-sm font-black">Rp {records.filter(r => r.type === 'INCOME').reduce((acc, r) => acc + r.amount, 0).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-400 rounded-lg text-red-900"><TrendingDown size={16}/></div>
                    <span className="text-sm font-bold">Pengeluaran</span>
                 </div>
                 <span className="text-sm font-black text-red-200">Rp {records.filter(r => r.type === 'EXPENSE').reduce((acc, r) => acc + r.amount, 0).toLocaleString('id-ID')}</span>
              </div>
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b dark:border-slate-700 flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-800 dark:text-white">Riwayat Transaksi</h2>
          <button className="text-slate-400 hover:text-emerald-600"><Filter size={20}/></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-widest">
              <tr>
                <th className="px-8 py-5">Tanggal</th>
                <th className="px-8 py-5">Deskripsi</th>
                <th className="px-8 py-5">Kategori</th>
                <th className="px-8 py-5">Tipe</th>
                <th className="px-8 py-5 text-right">Jumlah</th>
                {isAdmin && <th className="px-8 py-5">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
              {records.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors group">
                  <td className="px-8 py-5 text-sm text-slate-500 dark:text-slate-400">{new Date(item.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td className="px-8 py-5 text-sm font-bold text-slate-800 dark:text-white">{item.description}</td>
                  <td className="px-8 py-5">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded text-[9px] font-black uppercase">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`text-[10px] font-black uppercase ${item.type === 'INCOME' ? 'text-emerald-600' : 'text-red-500'}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right text-sm font-black text-slate-900 dark:text-white">Rp {item.amount.toLocaleString('id-ID')}</td>
                  {isAdmin && (
                    <td className="px-8 py-5">
                       <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => { setEditingRecord(item); setModalOpen(true); }} className="text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-1.5 rounded"><Edit3 size={14}/></button>
                          <button onClick={() => deleteRecord(item.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded"><Trash2 size={14}/></button>
                       </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FINANCE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl relative">
            <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600"><X size={24}/></button>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">{editingRecord ? 'Edit Transaksi' : 'Transaksi Baru'}</h2>
            <form onSubmit={addOrUpdateRecord} className="space-y-4">
              <input required defaultValue={editingRecord?.description} name="description" placeholder="Deskripsi Transaksi" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
              <div className="grid grid-cols-2 gap-4">
                <input required type="date" defaultValue={editingRecord?.date} name="date" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input required type="number" defaultValue={editingRecord?.amount} name="amount" placeholder="Jumlah (Rp)" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <select name="type" defaultValue={editingRecord?.type || 'INCOME'} className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white">
                   <option value="INCOME">Pemasukan</option>
                   <option value="EXPENSE">Pengeluaran</option>
                </select>
                <input required defaultValue={editingRecord?.category} name="category" placeholder="Kategori (e.g. Infaq)" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
              </div>
              <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all mt-4">
                Simpan Transaksi
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const Edit3 = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 20h9"></path>
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
  </svg>
);

export default Finance;
