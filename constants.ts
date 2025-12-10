import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    tagline: 'The ultimate iPhone.',
    price: 999,
    image: 'https://picsum.photos/400/500?grayscale&blur=1', 
    colors: ['#4c4b49', '#f2f2f2', '#263045', '#8d8982'], // Black, White, Blue, Natural Titanium
    storage: ['128GB', '256GB', '512GB', '1TB'],
    features: ['A18 Pro chip', 'Camera Control', '4K 120 fps Dolby Vision', 'Titanium design'],
    description: 'iPhone 16 Pro features a Grade 5 titanium design with a new, refined microblasted finish. Titanium has one of the best strength-to-weight ratios of any metal, making these models incredibly strong and impressively light.',
    isNew: true
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    tagline: 'Total powerhouse.',
    price: 799,
    image: 'https://picsum.photos/400/501?grayscale&blur=1',
    colors: ['#000000', '#fafafa', '#eab8d3', '#bce0cd', '#aebcd8'],
    storage: ['128GB', '256GB', '512GB'],
    features: ['A18 chip', 'Camera Control', 'Action button', 'Huge battery life boost'],
    description: 'iPhone 16. Built for Apple Intelligence. Camera Control. 48MP Fusion Camera. Five vibrant colors. And the A18 chip.',
    isNew: true
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    tagline: 'As amazing as ever.',
    price: 699,
    image: 'https://picsum.photos/400/502?grayscale&blur=1',
    colors: ['#000000', '#e3f3d5', '#fbf5ce', '#fdecec', '#dbe7f4'],
    storage: ['128GB', '256GB', '512GB'],
    features: ['A16 Bionic', 'Dynamic Island', '48MP Main camera', 'USB-C'],
    description: 'The Dynamic Island bubbles up alerts and Live Activities — so you don’t miss them while you’re doing something else.',
    isNew: false
  },
  {
    id: 'iphone-se',
    name: 'iPhone SE',
    tagline: 'Love the power. Love the price.',
    price: 429,
    image: 'https://picsum.photos/400/503?grayscale&blur=1',
    colors: ['#1d1d1f', '#f9f6ef', '#ba0c2f'],
    storage: ['64GB', '128GB', '256GB'],
    features: ['A15 Bionic', 'Home button', '5G cellular', 'Compact 4.7" design'],
    description: 'Speedy A15 Bionic chip. A big leap in battery life. Durable design. 5G superstar. And a Home button with Touch ID.',
    isNew: false
  }
];