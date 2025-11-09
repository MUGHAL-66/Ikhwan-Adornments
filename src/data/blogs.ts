export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Layering Jewellery',
    excerpt: 'Discover the secrets to creating the perfect layered look with your favorite pieces.',
    content: 'Layering jewellery is an art form that allows you to express your personal style. Start with delicate pieces and build up to statement items...',
    image: 'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjcxMTk5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Amina Khan',
    date: 'November 5, 2025',
    category: 'Styling Tips',
  },
  {
    id: '2',
    title: 'Caring for Your Precious Jewels',
    excerpt: 'Learn the best practices to keep your jewellery looking beautiful for years to come.',
    content: 'Proper care and maintenance are essential for preserving the beauty of your jewellery collection. Store pieces separately to avoid scratches...',
    image: 'https://images.unsplash.com/photo-1633459653247-c09d20fb22e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwY3JhZnRzbWFuc2hpcHxlbnwxfHx8fDE3NjI2MTIzOTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Sara Ahmed',
    date: 'November 1, 2025',
    category: 'Care Guide',
  },
  {
    id: '3',
    title: 'Bridal Jewellery Trends 2025',
    excerpt: 'Explore the latest trends in bridal jewellery and find the perfect pieces for your special day.',
    content: 'This season, brides are embracing both traditional and contemporary styles. Rose gold continues to dominate...',
    image: 'https://images.unsplash.com/photo-1741885177676-98cd52bd6484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHdlYXJpbmclMjBqZXdlbHJ5fGVufDF8fHx8MTc2MjY3MjkwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Fatima Malik',
    date: 'October 28, 2025',
    category: 'Trends',
  },
];
