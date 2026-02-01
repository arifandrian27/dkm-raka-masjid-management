
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Wallet, Users, Package, HandCoins, 
  HeartHandshake, ShieldCheck, MessageSquareText, Menu, X, 
  ChevronRight, Settings as SettingsIcon, LogIn, LogOut, Sun, Moon 
} from 'lucide-react';

import Dashboard from './pages/Dashboard';
import Finance from './pages/Finance';
import JamaahPage from './pages/JamaahPage';
import Assets from './pages/Assets';
import ZiswafPage from './pages/ZiswafPage';
import Donations from './pages/Donations';
import DST from './pages/DST';
import AIHub from './pages/AIHub';
import Settings from './pages/Settings';
import Login from './pages/Login';

import { AuthRole, MosqueSettings } from './types';
import { loadData, saveData } from './services/dataService';

interface AppContextType {
  role: AuthRole;
  setRole: (role: AuthRole) => void;
  settings: MosqueSettings;
  setSettings: (settings: MosqueSettings) => void;
  logout: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

const SidebarLink = ({ to, icon: Icon, label, onClick, hidden = false }: { to: string, icon: any, label: string, onClick?: () => void, hidden?: boolean }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  if (hidden) return null;
  
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        isActive 
          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 dark:shadow-none' 
          : 'text-slate-600 dark:text-slate-400 hover:bg-emerald-50 dark:hover:bg-slate-800 hover:text-emerald-700 dark:hover:text-emerald-400'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
      {isActive && <ChevronRight size={16} className="ml-auto" />}
    </Link>
  );
};

const App: React.FC = () => {
  const [role, setRole] = useState<AuthRole>(loadData('role', 'PUBLIC'));
  const [settings, setSettings] = useState<MosqueSettings>(loadData('settings', {
    name: 'Masjid Al-Raka',
    logo: 'R',
    theme: 'light'
  }));
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    saveData('role', role);
  }, [role]);

  useEffect(() => {
    saveData('settings', settings);
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const logout = () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
      setRole('PUBLIC');
      window.location.hash = '/';
    }
  };

  return (
    <AppContext.Provider value={{ role, setRole, settings, setSettings, logout }}>
      <Router>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row transition-colors duration-300">
          {/* Mobile Header */}
          <header className="md:hidden bg-white dark:bg-slate-800 border-b dark:border-slate-700 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">{settings.logo}</div>
              <h1 className="font-bold text-lg text-emerald-900 dark:text-emerald-400 tracking-tight truncate max-w-[150px]">{settings.name}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setSettings({...settings, theme: settings.theme === 'dark' ? 'light' : 'dark'})} className="p-2 text-slate-600 dark:text-slate-400">
                {settings.theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}
              </button>
              <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600 dark:text-slate-400">
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </header>

          {/* Sidebar */}
          <aside className={`
            fixed inset-0 z-40 bg-white dark:bg-slate-800 border-r dark:border-slate-700 w-72 transition-transform duration-300 transform md:relative md:translate-x-0
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            <div className="p-6 h-full flex flex-col">
              <div className="hidden md:flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">{settings.logo}</div>
                <div>
                  <h1 className="font-bold text-xl text-emerald-900 dark:text-emerald-400 leading-none truncate w-40">{settings.name}</h1>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-semibold">Mosque System</p>
                </div>
              </div>

              <nav className="flex-1 space-y-1 overflow-y-auto pr-2">
                <SidebarLink to="/" icon={LayoutDashboard} label="Dashboard" onClick={() => setSidebarOpen(false)} />
                <SidebarLink to="/finance" icon={Wallet} label="Keuangan" onClick={() => setSidebarOpen(false)} />
                <SidebarLink to="/jamaah" icon={Users} label="Jamaah" onClick={() => setSidebarOpen(false)} />
                <SidebarLink to="/assets" icon={Package} label="Aset Masjid" onClick={() => setSidebarOpen(false)} />
                <SidebarLink to="/ziswaf" icon={HandCoins} label="ZISWAF" onClick={() => setSidebarOpen(false)} />
                <SidebarLink to="/donations" icon={HeartHandshake} label="Donasi" onClick={() => setSidebarOpen(false)} />
                
                <div className="pt-4 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4">Internal Access</div>
                <SidebarLink to="/dst" icon={ShieldCheck} label="DKM Support Team" onClick={() => setSidebarOpen(false)} hidden={role === 'PUBLIC'} />
                <SidebarLink to="/ai-hub" icon={MessageSquareText} label="Asisten AI" onClick={() => setSidebarOpen(false)} hidden={role === 'PUBLIC'} />
                <SidebarLink to="/settings" icon={SettingsIcon} label="Pengaturan" onClick={() => setSidebarOpen(false)} hidden={role !== 'ADMIN'} />
              </nav>

              <div className="mt-6 space-y-2">
                {role === 'PUBLIC' ? (
                  <Link 
                    to="/login" 
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    <LogIn size={18} /> Admin Login
                  </Link>
                ) : (
                  <button 
                    onClick={logout}
                    className="flex items-center justify-center gap-2 w-full py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl font-bold hover:bg-red-100 transition-colors"
                  >
                    <LogOut size={18} /> Keluar ({role})
                  </button>
                )}
                
                <div className="p-3 bg-emerald-50 dark:bg-slate-700/50 rounded-xl border border-emerald-100 dark:border-slate-600 flex items-center justify-between">
                   <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-400 uppercase">Tema {settings.theme}</span>
                   <button onClick={() => setSettings({...settings, theme: settings.theme === 'dark' ? 'light' : 'dark'})} className="text-slate-500 dark:text-slate-400">
                     {settings.theme === 'dark' ? <Sun size={14}/> : <Moon size={14}/>}
                   </button>
                </div>
              </div>
            </div>
          </aside>

          {isSidebarOpen && <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-30 md:hidden" onClick={() => setSidebarOpen(false)} />}

          <main className="flex-1 overflow-y-auto h-screen p-4 md:p-8 lg:p-10">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/jamaah" element={<JamaahPage />} />
              <Route path="/assets" element={<Assets />} />
              <Route path="/ziswaf" element={<ZiswafPage />} />
              <Route path="/donations" element={<Donations />} />
              <Route path="/dst" element={<DST />} />
              <Route path="/ai-hub" element={<AIHub />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppContext.Provider>
  );
};

export default App;
