export interface Service {
  id: string;
  name: string;
  category: 'it' | 'placement' | 'banking' | 'tendering' | 'manpower';
  price: number;
  description: string;
  features: string[];
  badge?: string;
  icon: string;
}

export interface Milestone {
  title: string;
  date: string;
  completed: boolean;
}

export interface Task {
  id: string;
  name: string;
  completed: boolean;
}

export interface Payment {
  id: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'failed';
  invoiceId: string;
}

export interface SupportMessage {
  sender: 'client' | 'admin';
  text: string;
  date: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  status: 'open' | 'closed';
  messages: SupportMessage[];
}

export interface Project {
  id: string; // e.g. BEST-101
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  companyName?: string;
  title: string;
  category: 'it' | 'placement' | 'banking' | 'tendering' | 'manpower';
  progress: number; // 0 to 100
  status: 'active' | 'completed' | 'on_hold' | 'pending';
  startDate: string;
  estimatedCompletion: string;
  milestones: Milestone[];
  tasks: Task[];
  payments: Payment[];
  supportTickets: SupportTicket[];
}

export interface Transaction {
  id: string; // TXN-XXXXXX
  date: string;
  amount: number;
  serviceId: string;
  serviceName: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  paymentMethod: string;
  status: 'success' | 'failed';
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
  date: string;
  status: 'new' | 'responded' | 'closed';
}
