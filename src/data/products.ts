export interface Product {
  id: string;
  name: string;
  category: 'necklaces' | 'earrings' | 'rings' | 'bracelets';
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  material: string;
  color: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Heritage Necklace',
    category: 'necklaces',
    price: 12500,
    originalPrice: 15000,
    images: [
      'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjcxMTk5MXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1733761013921-89d19f4a2194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBuZWNrbGFjZSUyMGNsb3NldXB8ZW58MXx8fHwxNzYyNzExOTkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'An exquisite piece featuring intricate craftsmanship with premium materials. Perfect for special occasions.',
    material: 'Gold Plated',
    color: 'Gold',
    inStock: true,
    rating: 4.8,
    reviews: 124,
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: '2',
    name: 'Celestial Drop Earrings',
    category: 'earrings',
    price: 5500,
    images: [
      'https://images.unsplash.com/photo-1684439673104-f5d22791c71a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZWFycmluZ3MlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY5OTg5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1741885177676-98cd52bd6484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY3MjkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'Elegant drop earrings that add a touch of sophistication to any ensemble.',
    material: 'Rose Gold Plated',
    color: 'Rose Gold',
    inStock: true,
    rating: 4.9,
    reviews: 89,
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: '3',
    name: 'Diamond Mirage Ring',
    category: 'rings',
    price: 8900,
    images: [
      'https://images.unsplash.com/photo-1638382874453-6f93c3b4b36a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByaW5ncyUyMGpld2Vscnl8ZW58MXx8fHwxNzYyNjMwNTgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758995115867-4ef47c98824e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwZGlzcGxheSUyMGx1eHVyeXxlbnwxfHx8fDE3NjI2ODUxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'A stunning ring with brilliant stone work that captures light beautifully.',
    material: 'Silver Plated',
    color: 'Silver',
    inStock: true,
    rating: 4.7,
    reviews: 56,
    isBestSeller: false,
    isNewArrival: true,
  },
  {
    id: '4',
    name: 'Eternal Grace Bracelet',
    category: 'bracelets',
    price: 7200,
    images: [
      'https://images.unsplash.com/photo-1689397136362-dce64e557fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY1NDg1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1633459653247-c09d20fb22e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwY3JhZnRzbWFuc2hpcHxlbnwxfHx8fDE3NjI2MTIzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'A delicate bracelet combining elegance with timeless design.',
    material: 'Gold Plated',
    color: 'Gold',
    inStock: true,
    rating: 4.6,
    reviews: 72,
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: '5',
    name: 'Persian Pearl Necklace',
    category: 'necklaces',
    price: 14500,
    images: [
      'https://images.unsplash.com/photo-1733761013921-89d19f4a2194?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBuZWNrbGFjZSUyMGNsb3NldXB8ZW58MXx8fHwxNzYyNzExOTkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjcxMTk5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'Luxurious pearl necklace with intricate detailing and elegant design.',
    material: 'Pearl & Gold Plated',
    color: 'Gold & Pearl',
    inStock: true,
    rating: 5.0,
    reviews: 143,
    isBestSeller: true,
    isNewArrival: true,
  },
  {
    id: '6',
    name: 'Vintage Rose Earrings',
    category: 'earrings',
    price: 4800,
    images: [
      'https://images.unsplash.com/photo-1684439673104-f5d22791c71a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZWFycmluZ3MlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY5OTg5NXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1741885177676-98cd52bd6484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY3MjkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'Classic vintage-inspired earrings perfect for everyday elegance.',
    material: 'Rose Gold Plated',
    color: 'Rose Gold',
    inStock: true,
    rating: 4.5,
    reviews: 67,
    isBestSeller: false,
    isNewArrival: false,
  },
  {
    id: '7',
    name: 'Crown Jewel Ring',
    category: 'rings',
    price: 9500,
    images: [
      'https://images.unsplash.com/photo-1638382874453-6f93c3b4b36a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByaW5ncyUyMGpld2Vscnl8ZW58MXx8fHwxNzYyNjMwNTgxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1758995115867-4ef47c98824e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwZGlzcGxheSUyMGx1eHVyeXxlbnwxfHx8fDE3NjI2ODUxMTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'Regal ring design fit for royalty with exquisite stone settings.',
    material: 'Gold Plated',
    color: 'Gold',
    inStock: false,
    rating: 4.9,
    reviews: 91,
    isBestSeller: true,
    isNewArrival: false,
  },
  {
    id: '8',
    name: 'Sapphire Dream Bracelet',
    category: 'bracelets',
    price: 6800,
    images: [
      'https://images.unsplash.com/photo-1689397136362-dce64e557fcc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY1NDg1M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1633459653247-c09d20fb22e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwY3JhZnRzbWFuc2hpcHxlbnwxfHx8fDE3NjI2MTIzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    description: 'Beautiful bracelet with deep blue stone accents and intricate chain work.',
    material: 'Silver Plated',
    color: 'Silver & Blue',
    inStock: true,
    rating: 4.7,
    reviews: 48,
    isBestSeller: false,
    isNewArrival: true,
  },
];

export const getProductsByCategory = (category: string) => {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
};

export const getBestSellers = () => products.filter(p => p.isBestSeller);
export const getNewArrivals = () => products.filter(p => p.isNewArrival);
