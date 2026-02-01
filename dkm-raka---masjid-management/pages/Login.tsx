
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../App';
import { Lock, ShieldCheck, User } from 'lucide-react';

const Login: React.FC = () => {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'ADMIN' | 'DST'>('ADMIN');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'ADMIN') {
      if (username === 'dkmraka' && password === '2025') {
        context?.setRole('ADMIN');
        navigate('/');
      } else {
        setError('Username atau Password Admin salah.');
      }
    } else {
      // Mock logic for DST Member
      if (username === 'dstmember' && password === 'support') {
        context?.setRole('DST');
        navigate('/dst');
      } else {
        setError('ID atau Password Anggota DST salah.');
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-700">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-emerald-200 dark:shadow-none">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">Akses Sistem RAKA</h1>
          <p className="text-slate-500 text-sm mt-1">Silakan masuk untuk mengelola data masjid.</p>
        </div>

        <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-xl mb-6">
          <button 
            onClick={() => setMode('ADMIN')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all ${mode === 'ADMIN' ? 'bg-white dark:bg-slate-700 text-emerald-600 shadow-sm' : 'text-slate-500'}`}
          >
            <ShieldCheck size={14} /> Admin
          </button>
          <button 
            onClick={() => setMode('DST')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all ${mode === 'DST' ? 'bg-white dark:bg-slate-700 text-emerald-600 shadow-sm' : 'text-slate-500'}`}
          >
            <User size={14} /> DST Member
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Username / ID</label>
            <input 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 dark:text-white" 
              placeholder={mode === 'ADMIN' ? 'dkmraka' : 'ID Anggota'}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Password</label>
            <input 
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 dark:text-white" 
              placeholder="••••••••"
            />
          </div>
          
          {error && <p className="text-red-500 text-xs font-bold text-center mt-2">{error}</p>}

          <button type="submit" className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-100 dark:shadow-none transition-all mt-4">
            Masuk Sekarang
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 mt-8">
          Masuk sebagai {mode === 'ADMIN' ? 'Administrator Utama' : 'DKM Support Team'}
        </p>
      </div>
    </div>
  );
};

export default Login;
