
import React, { useState, useEffect, useContext } from 'react';
import { UserPlus, CheckCircle2, Clock, PlayCircle, Plus, Trash2, Edit3, X, Save, Phone, Mail, Award, FileText } from 'lucide-react';
import { AppContext } from '../App';
import { DSTPersonnel, DSTTask } from '../types';
import { loadData, saveData, syncToGoogleSheets } from '../services/dataService';

const DST: React.FC = () => {
  const context = useContext(AppContext);
  const isAdmin = context?.role === 'ADMIN';
  const isDST = context?.role === 'DST' || isAdmin;

  const [personnel, setPersonnel] = useState<DSTPersonnel[]>(loadData('dst_personnel', []));
  const [tasks, setTasks] = useState<DSTTask[]>(loadData('dst_tasks', []));
  
  const [isHRModalOpen, setHRModalOpen] = useState(false);
  const [isTaskModalOpen, setTaskModalOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState<DSTPersonnel | null>(null);
  const [editingTask, setEditingTask] = useState<DSTTask | null>(null);

  // Persistence
  useEffect(() => saveData('dst_personnel', personnel), [personnel]);
  useEffect(() => saveData('dst_tasks', tasks), [tasks]);

  const addOrUpdateHR = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const person: DSTPersonnel = {
      id: editingPerson?.id || Date.now().toString(),
      employeeId: formData.get('employeeId') as string,
      name: formData.get('name') as string,
      whatsapp: formData.get('whatsapp') as string,
      email: formData.get('email') as string,
      certificate: formData.get('certificate') as string,
      appointmentLetter: formData.get('appointmentLetter') as string,
      role: formData.get('role') as string,
    };

    if (confirm(`Apakah Anda yakin ingin ${editingPerson ? 'memperbarui' : 'menambah'} data personel ini?`)) {
      if (editingPerson) {
        setPersonnel(personnel.map(p => p.id === editingPerson.id ? person : p));
        syncToGoogleSheets('Personnel', 'UPDATE', person);
      } else {
        setPersonnel([...personnel, person]);
        syncToGoogleSheets('Personnel', 'CREATE', person);
      }
      setHRModalOpen(false);
      setEditingPerson(null);
    }
  };

  const deleteHR = (id: string) => {
    if (confirm('Hapus data personel ini secara permanen?')) {
      const filtered = personnel.filter(p => p.id !== id);
      setPersonnel(filtered);
      syncToGoogleSheets('Personnel', 'DELETE', { id });
    }
  };

  const addOrUpdateTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const task: DSTTask = {
      id: editingTask?.id || Date.now().toString(),
      title: formData.get('title') as string,
      assignedTo: formData.get('assignedTo') as string,
      status: formData.get('status') as any,
      progress: parseInt(formData.get('progress') as string),
      deadline: formData.get('deadline') as string,
    };

    if (confirm(`Simpan perubahan tugas "${task.title}"?`)) {
      if (editingTask) {
        setTasks(tasks.map(t => t.id === editingTask.id ? task : t));
      } else {
        setTasks([...tasks, task]);
      }
      setTaskModalOpen(false);
      setEditingTask(null);
    }
  };

  if (!isDST) return <div className="text-center mt-20 font-bold text-red-500">Akses Ditolak. Silakan masuk.</div>;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">DKM Support Team (DST)</h1>
          <p className="text-slate-500">Pusat kendali operasional dan manajemen SDM masjid.</p>
        </div>
        {isAdmin && (
          <div className="flex gap-3">
            <button 
              onClick={() => { setEditingPerson(null); setHRModalOpen(true); }}
              className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 dark:shadow-none"
            >
              <UserPlus size={18} /> Tambah Personel
            </button>
            <button 
              onClick={() => { setEditingTask(null); setTaskModalOpen(true); }}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 dark:bg-slate-700 text-white rounded-xl font-bold hover:bg-slate-900 transition-all"
            >
              <Plus size={18} /> Tugas Baru
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm">
            <h2 className="text-lg font-black text-slate-800 dark:text-white mb-6">Database Personel</h2>
            <div className="space-y-4">
              {personnel.length === 0 && <p className="text-center text-slate-400 text-sm py-4">Belum ada data personel.</p>}
              {personnel.map((person) => (
                <div key={person.id} className="group relative bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-transparent hover:border-emerald-200 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-xl flex items-center justify-center font-black text-lg">
                      {person.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-900 dark:text-white truncate">{person.name}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{person.role}</p>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                           <Phone size={10} /> {person.whatsapp}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                           <Award size={10} /> No: {person.employeeId}
                        </div>
                      </div>
                    </div>
                  </div>
                  {isAdmin && (
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setEditingPerson(person); setHRModalOpen(true); }} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded"><Edit3 size={14}/></button>
                      <button onClick={() => deleteHR(person.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14}/></button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-700 shadow-sm">
            <h2 className="text-lg font-black text-slate-800 dark:text-white mb-6">Progress Tugas Strategis</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tasks.length === 0 && <p className="col-span-2 text-center text-slate-400 text-sm py-10">Tidak ada tugas aktif.</p>}
              {tasks.map((task) => (
                <div key={task.id} className="p-5 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-700 relative group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      {task.status === 'Completed' ? <CheckCircle2 className="text-emerald-500" size={20} /> : <Clock className="text-amber-500" size={20} />}
                      <span className="font-bold text-slate-800 dark:text-white leading-tight">{task.title}</span>
                    </div>
                    {isAdmin && (
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setEditingTask(task); setTaskModalOpen(true); }} className="p-1 text-blue-500"><Edit3 size={14}/></button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Progres</span>
                      <span>{task.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className={`h-full transition-all duration-1000 ${task.progress === 100 ? 'bg-emerald-500' : 'bg-emerald-600'}`} style={{ width: `${task.progress}%` }} />
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[10px] text-slate-400 font-medium">Pic: <span className="text-slate-700 dark:text-slate-300">{task.assignedTo}</span></span>
                      <span className="text-[10px] bg-white dark:bg-slate-800 px-2 py-0.5 rounded border dark:border-slate-700 text-slate-500">DL: {task.deadline}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HR MODAL */}
      {isHRModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl relative">
            <button onClick={() => setHRModalOpen(false)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600"><X size={24}/></button>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">{editingPerson ? 'Edit Personel' : 'Tambah Personel'}</h2>
            <form onSubmit={addOrUpdateHR} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required defaultValue={editingPerson?.name} name="name" placeholder="Nama Lengkap" className="col-span-2 px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input required defaultValue={editingPerson?.employeeId} name="employeeId" placeholder="ID Anggota" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input required defaultValue={editingPerson?.role} name="role" placeholder="Jabatan/Role" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input required defaultValue={editingPerson?.whatsapp} name="whatsapp" placeholder="Nomor WhatsApp" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input required type="email" defaultValue={editingPerson?.email} name="email" placeholder="Alamat Email" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input defaultValue={editingPerson?.certificate} name="certificate" placeholder="Nomor Sertifikat" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input defaultValue={editingPerson?.appointmentLetter} name="appointmentLetter" placeholder="Nomor Surat Tugas" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
              </div>
              <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all mt-4 flex items-center justify-center gap-2">
                <Save size={20}/> Simpan Data Personel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TASK MODAL */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl relative">
            <button onClick={() => setTaskModalOpen(false)} className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600"><X size={24}/></button>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">{editingTask ? 'Edit Tugas' : 'Tugas Baru'}</h2>
            <form onSubmit={addOrUpdateTask} className="space-y-4">
              <input required defaultValue={editingTask?.title} name="title" placeholder="Nama Tugas/Proyek" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
              <div className="grid grid-cols-2 gap-4">
                <input required defaultValue={editingTask?.assignedTo} name="assignedTo" placeholder="Nama Penanggung Jawab" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <input required type="date" defaultValue={editingTask?.deadline} name="deadline" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
                <select name="status" defaultValue={editingTask?.status || 'Pending'} className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white">
                   <option value="Pending">Pending</option>
                   <option value="On Progress">On Progress</option>
                   <option value="Completed">Completed</option>
                </select>
                <input required type="number" min="0" max="100" defaultValue={editingTask?.progress || 0} name="progress" placeholder="Progress %" className="px-4 py-3 bg-slate-50 dark:bg-slate-900 rounded-xl w-full border-none focus:ring-2 focus:ring-emerald-500 dark:text-white" />
              </div>
              <button type="submit" className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all mt-4">
                Simpan Tugas
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DST;
