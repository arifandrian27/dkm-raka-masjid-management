
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Wallet, HeartPulse } from 'lucide-react';

const data = [
  { name: 'Sen', income: 4000, expense: 2400 },
  { name: 'Sel', income: 3000, expense: 1398 },
  { name: 'Rab', income: 2000, expense: 9800 },
  { name: 'Kam', income: 2780, expense: 3908 },
  { name: 'Jum', income: 1890, expense: 4800 },
  { name: 'Sab', income: 2390, expense: 3800 },
  { name: 'Min', income: 3490, expense: 4300 },
];

const StatCard = ({ icon: Icon, label, value, trend, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} text-white`}>
        <Icon size={24} />
      </div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.includes('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
        {trend}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{label}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Assalamu'alaikum, Admin</h1>
          <p className="text-slate-500">Berikut adalah ringkasan operasional Masjid Al-Raka hari ini.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-emerald-200 transition-all">
          Buat Laporan Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Wallet} label="Saldo Kas" value="Rp 45.230.000" trend="+12.5%" color="bg-emerald-500" />
        <StatCard icon={Users} label="Total Jamaah" value="1.248" trend="+3.2%" color="bg-blue-500" />
        <StatCard icon={HeartPulse} label="Ziswaf Terkumpul" value="Rp 12.800.000" trend="+5.4%" color="bg-purple-500" />
        <StatCard icon={TrendingUp} label="Donasi Bulan Ini" value="Rp 8.450.000" trend="-2.1%" color="bg-amber-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-slate-800">Tren Keuangan (Mingguan)</h2>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-slate-500 font-medium">Pemasukan</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <span className="text-xs text-slate-500 font-medium">Pengeluaran</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: '600' }}
                />
                <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#e2e8f0" strokeWidth={3} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <h2 className="text-lg font-bold text-slate-800 mb-6">Aktivitas Terkini</h2>
          <div className="flex-1 space-y-6">
            {[
              { title: 'Infaq Shalat Jumat', time: '2 jam yang lalu', amount: '+Rp 2.500.000', type: 'in' },
              { title: 'Pembayaran Listrik', time: '5 jam yang lalu', amount: '-Rp 1.200.000', type: 'out' },
              { title: 'Donasi Renovasi', time: 'Kemarin', amount: '+Rp 5.000.000', type: 'in' },
              { title: 'Gaji Marbot', time: 'Kemarin', amount: '-Rp 3.500.000', type: 'out' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${activity.type === 'in' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                  {activity.type === 'in' ? '↑' : '↓'}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800 leading-none">{activity.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{activity.time}</p>
                </div>
                <span className={`text-sm font-bold ${activity.type === 'in' ? 'text-emerald-600' : 'text-slate-600'}`}>
                  {activity.amount}
                </span>
              </div>
            ))}
          </div>
          <button className="mt-8 w-full py-3 text-slate-500 hover:text-emerald-600 font-semibold text-sm transition-colors border-t border-slate-50">
            Lihat Semua Aktivitas
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
