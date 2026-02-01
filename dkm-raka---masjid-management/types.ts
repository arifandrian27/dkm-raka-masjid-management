
export type AuthRole = 'ADMIN' | 'DST' | 'PUBLIC';

export interface MosqueSettings {
  name: string;
  logo: string;
  theme: 'light' | 'dark';
}

export interface FinanceRecord {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category: string;
}

export interface Jamaah {
  id: string;
  name: string;
  address: string;
  phone: string;
  status: string;
}

export interface Asset {
  id: string;
  name: string;
  condition: 'Baik' | 'Rusak' | 'Perbaikan';
  location: string;
  quantity: number;
}

export interface Ziswaf {
  id: string;
  donatur: string;
  type: 'Zakat' | 'Infaq' | 'Shadaqah' | 'Waqf';
  amount: number;
  date: string;
}

export interface DSTPersonnel {
  id: string;
  employeeId: string;
  name: string;
  whatsapp: string;
  email: string;
  certificate: string;
  appointmentLetter: string;
  role: string;
}

export interface DSTTask {
  id: string;
  title: string;
  assignedTo: string;
  status: 'Pending' | 'On Progress' | 'Completed';
  progress: number;
  deadline: string;
}
