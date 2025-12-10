export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  image: string;
  colors: string[];
  storage: string[];
  features: string[];
  description: string;
  isNew?: boolean;
}

export interface CartItem extends Product {
  selectedColor: string;
  selectedStorage: string;
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}