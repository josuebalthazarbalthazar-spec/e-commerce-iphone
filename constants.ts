import { Transaction, Metric, ChartData } from './types';

export const METRICS: Metric[] = [
  { label: 'Receita Total', value: 'R$ 124.500', change: '+12.5%', trend: 'up', iconName: 'DollarSign' },
  { label: 'Novos Clientes', value: '1,240', change: '+5.2%', trend: 'up', iconName: 'Users' },
  { label: 'Pedidos Pendentes', value: '23', change: '-2.0%', trend: 'down', iconName: 'ShoppingBag' },
  { label: 'Taxa de Conversão', value: '3.4%', change: '+1.8%', trend: 'up', iconName: 'Activity' },
];

export const RECENT_TRANSACTIONS: Transaction[] = [
  { id: 'ORD-7782', customer: 'Tech Solutions Ltda', email: 'contato@techsolutions.com', amount: 4500.00, status: 'Completed', date: 'Hoje', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: 'ORD-7783', customer: 'João Silva', email: 'joao.silva@email.com', amount: 230.50, status: 'Completed', date: 'Hoje', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: 'ORD-7784', customer: 'Maria Oliveira', email: 'maria.o@email.com', amount: 1250.00, status: 'Pending', date: 'Ontem', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: 'ORD-7785', customer: 'Consultoria Global', email: 'financeiro@global.com', amount: 3400.00, status: 'Completed', date: 'Ontem', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: 'ORD-7786', customer: 'Roberto Santos', email: 'roberto@email.com', amount: 89.90, status: 'Cancelled', date: '12 Mar', avatar: 'https://i.pravatar.cc/150?u=5' },
];

export const REVENUE_DATA: ChartData[] = [
  { label: 'Jan', value: 45000 },
  { label: 'Fev', value: 52000 },
  { label: 'Mar', value: 48000 },
  { label: 'Abr', value: 61000 },
  { label: 'Mai', value: 58000 },
  { label: 'Jun', value: 75000 },
];