export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  // Stationery & Notes (cat-stationery)
  {
    id: 'prod-101',
    categoryId: 'cat-stationery',
    name: 'Spiral Ruled Lab Notebook',
    price: 120,
    quantity: '200 Pages • Pack of 2',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-102',
    categoryId: 'cat-stationery',
    name: 'Fine-Tip Gel Pens & Highlighter Set',
    price: 95,
    quantity: 'Set of 6',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=600&q=80',
  },

  // Late-Night Snacks (cat-snacks)
  {
    id: 'prod-201',
    categoryId: 'cat-snacks',
    name: 'Roasted Masala Makhana',
    price: 85,
    quantity: '90g Pouch',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-202',
    categoryId: 'cat-snacks',
    name: 'Dark Chocolate Oat Energy Bars',
    price: 150,
    quantity: 'Pack of 3',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80',
  },

  // Study Gear (cat-study-gear)
  {
    id: 'prod-301',
    categoryId: 'cat-study-gear',
    name: 'Foldable Aluminum Laptop Stand',
    price: 649,
    quantity: '1 Unit • Carry Pouch',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-302',
    categoryId: 'cat-study-gear',
    name: 'Braided USB-C Fast Charging Cable',
    price: 299,
    quantity: '1.5m • 65W',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
  },

  // Bottles & Room (cat-bottles-room)
  {
    id: 'prod-401',
    categoryId: 'cat-bottles-room',
    name: 'Insulated Stainless Steel Flask',
    price: 499,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'prod-402',
    categoryId: 'cat-bottles-room',
    name: 'Clip-On Rechargeable Desk Lamp',
    price: 399,
    quantity: '3 Brightness Modes',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
  },
];