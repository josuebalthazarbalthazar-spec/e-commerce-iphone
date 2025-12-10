export interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: 'Completed' | 'Pending' | 'Cancelled';
  date: string;
  avatar: string;
}

export interface Metric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  iconName: 'DollarSign' | 'Users' | 'ShoppingBag' | 'Activity';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface ChartData {
  label: string;
  value: number;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  isNew?: boolean;
  colors: string[];
  storage: string[];
  description: string;
  features: string[];
}

export interface CartItem extends Product {
  selectedColor: string;
  selectedStorage: string;
  quantity: number;
}