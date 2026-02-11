export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  status: 'Active' | 'Lead' | 'Customer' | 'Inactive';
  lastContacted: string;
  avatar: string;
  bio: string;
  address: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export interface Interaction {
  id: string;
  contactId: string;
  type: 'Email' | 'Call' | 'Meeting' | 'Note';
  content: string;
  date: string;
  user: string;
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  stage: 'Lead' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
  probability: number;
  createdAt: string;
  contactId: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Todo' | 'In Progress' | 'Completed';
}

const AVATARS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
];

export const CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Alex Thompson',
    email: 'alex@lumina.io',
    phone: '+1 (555) 123-4567',
    company: 'Lumina Tech',
    role: 'CTO',
    status: 'Customer',
    lastContacted: '2024-02-10',
    avatar: AVATARS[0],
    bio: 'Tech visionary and early adopter. Focused on scaling Lumina Tech to new heights with AI-driven solutions.',
    address: 'Silicon Valley, CA',
    socials: { linkedin: 'https://linkedin.com/in/alex-thompson', twitter: 'https://twitter.com/alex_t' }
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@horizon.com',
    phone: '+1 (555) 987-6543',
    company: 'Horizon Solutions',
    role: 'Head of Sales',
    status: 'Lead',
    lastContacted: '2024-02-11',
    avatar: AVATARS[2],
    bio: 'Sales veteran with a passion for customer success and sustainable growth.',
    address: 'New York, NY',
    socials: { linkedin: 'https://linkedin.com/in/sarah-chen' }
  },
  {
    id: '3',
    name: 'Marcus Miller',
    email: 'm.miller@stellar.biz',
    phone: '+44 20 7946 0958',
    company: 'Stellar Systems',
    role: 'Director',
    status: 'Active',
    lastContacted: '2024-02-09',
    avatar: AVATARS[1],
    bio: 'Industry leader in cloud infrastructure and enterprise security.',
    address: 'London, UK',
    socials: { github: 'https://github.com/marcus-m' }
  },
  ...Array.from({ length: 97 }, (_, i) => ({
    id: (i + 4).toString(),
    name: `User ${i + 4}`,
    email: `user${i + 4}@example.com`,
    phone: `+1 (555) ${Math.floor(Math.random() * 899 + 100)}-${Math.floor(Math.random() * 8999 + 1000)}`,
    company: `Company ${Math.floor(i / 5) + 1}`,
    role: ['CEO', 'Manager', 'Developer', 'Designer', 'HR'][i % 5],
    status: (['Active', 'Lead', 'Customer', 'Inactive'] as const)[i % 4],
    lastContacted: `2024-02-${(i % 28) + 1}`.padStart(10, '0'),
    avatar: AVATARS[i % AVATARS.length],
    bio: `A professional in the ${['technology', 'finance', 'healthcare', 'education'][i % 4]} sector with a focus on optimization.`,
    address: `${['Chicago', 'Austin', 'Miami', 'Seattle', 'Denver'][i % 5]}, USA`,
    socials: {}
  }))
];

export const INTERACTIONS: Interaction[] = [
  { id: 'i1', contactId: '1', type: 'Email', content: 'Discussed Q1 roadmap and potential upsell for enterprise features.', date: '2024-02-10 14:30', user: 'Current User' },
  { id: 'i2', contactId: '1', type: 'Call', content: 'Quick sync on the latest deployment. Client is very happy.', date: '2024-02-08 10:15', user: 'Current User' },
  { id: 'i3', contactId: '2', type: 'Meeting', content: 'Initial discovery call. Identified key pain points in their current workflow.', date: '2024-02-11 11:00', user: 'Sales Rep' },
];

export const DEALS: Deal[] = [
  { id: 'd1', title: 'Enterprise License', value: 45000, stage: 'Negotiation', probability: 75, createdAt: '2024-01-15', contactId: '1' },
  { id: 'd2', title: 'Cloud Migration', value: 12000, stage: 'Qualified', probability: 40, createdAt: '2024-01-20', contactId: '2' },
  { id: 'd3', title: 'Web App Dev', value: 8500, stage: 'Proposal', probability: 60, createdAt: '2024-02-01', contactId: '4' },
  { id: 'd4', title: 'Global Support', value: 150000, stage: 'Closed Won', probability: 100, createdAt: '2023-12-10', contactId: '1' },
  { id: 'd5', title: 'Consulting', value: 3500, stage: 'Closed Lost', probability: 0, createdAt: '2024-01-05', contactId: '5' },
  { id: 'd6', title: 'Mobile App', value: 25000, stage: 'Lead', probability: 10, createdAt: '2024-02-10', contactId: '3' },
];

export const TASKS: Task[] = [
  { id: 't1', title: 'Call Alex re: Enterprise License', dueDate: '2024-02-15', priority: 'High', status: 'Todo' },
  { id: 't2', title: 'Send proposal to Sarah', dueDate: '2024-02-14', priority: 'Medium', status: 'In Progress' },
  { id: 't3', title: 'Review last month reports', dueDate: '2024-02-12', priority: 'Low', status: 'Completed' },
  { id: 't4', title: 'Follow up with Vortex', dueDate: '2024-02-16', priority: 'High', status: 'Todo' },
];

export const REVENUE_DATA = [
  { month: 'Jan', revenue: 45000, deals: 12 },
  { month: 'Feb', revenue: 52000, deals: 15 },
  { month: 'Mar', revenue: 48000, deals: 10 },
  { month: 'Apr', revenue: 61000, deals: 18 },
  { month: 'May', revenue: 55000, deals: 14 },
  { month: 'Jun', revenue: 67000, deals: 21 },
  { month: 'Jul', revenue: 75000, deals: 25 },
  { month: 'Aug', revenue: 72000, deals: 22 },
  { month: 'Sep', revenue: 81000, deals: 28 },
  { month: 'Oct', revenue: 85000, deals: 30 },
  { month: 'Nov', revenue: 92000, deals: 35 },
  { month: 'Dec', revenue: 105000, deals: 42 },
];

export const PIPELINE_DATA = [
  { stage: 'Lead', count: 45, value: 120000 },
  { stage: 'Qualified', count: 32, value: 450000 },
  { stage: 'Proposal', count: 18, value: 280000 },
  { stage: 'Negotiation', count: 12, value: 350000 },
  { stage: 'Closed Won', count: 25, value: 850000 },
];
