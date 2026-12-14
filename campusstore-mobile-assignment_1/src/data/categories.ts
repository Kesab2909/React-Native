export type Category = {
  id: string;
  name: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat-stationery',
    name: 'Stationery & Notes',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-snacks',
    name: 'Late-Night Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cat-bottles-room',
    name: 'Bottles & Room',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
];