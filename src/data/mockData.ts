// Mock data for the e-commerce prototype
// This replaces JSON Server for static deployment

import type { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Electronic devices and gadgets',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
  },
  {
    id: 'clothing',
    name: 'Clothing',
    slug: 'clothing',
    description: 'Fashion and apparel',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400',
  },
  {
    id: 'books',
    name: 'Books',
    slug: 'books',
    description: 'Books and literature',
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
  },
  {
    id: 'home',
    name: 'Home & Garden',
    slug: 'home',
    description: 'Home decor and garden supplies',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    slug: 'wireless-headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    price: 29999, // $299.99 in cents
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
    ],
    stock: 50,
    rating: 4.5,
    reviews: 128,
    featured: true,
    tags: ['audio', 'wireless', 'premium'],
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    slug: 'smart-watch-pro',
    description: 'Advanced fitness tracking with heart rate monitor and GPS',
    price: 39999,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800',
    ],
    stock: 35,
    rating: 4.7,
    reviews: 256,
    featured: true,
    tags: ['wearable', 'fitness', 'smart'],
  },
  {
    id: '3',
    name: 'Laptop Backpack',
    slug: 'laptop-backpack',
    description: 'Durable water-resistant backpack with laptop compartment',
    price: 7999,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800',
    ],
    stock: 100,
    rating: 4.3,
    reviews: 89,
    featured: false,
    tags: ['accessories', 'travel'],
  },
  {
    id: '4',
    name: 'Mechanical Keyboard',
    slug: 'mechanical-keyboard',
    description: 'RGB backlit mechanical keyboard with blue switches',
    price: 12999,
    category: 'electronics',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800',
    ],
    stock: 45,
    rating: 4.6,
    reviews: 167,
    featured: true,
    tags: ['gaming', 'peripherals'],
  },
  {
    id: '5',
    name: 'Cotton T-Shirt',
    slug: 'cotton-t-shirt',
    description: 'Comfortable 100% organic cotton t-shirt',
    price: 2499,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
    ],
    stock: 200,
    rating: 4.4,
    reviews: 342,
    featured: false,
    tags: ['casual', 'basics'],
    variants: [
      { name: 'Size', options: ['S', 'M', 'L', 'XL'] },
      { name: 'Color', options: ['Black', 'White', 'Gray', 'Navy'] },
    ],
  },
  {
    id: '6',
    name: 'Denim Jeans',
    slug: 'denim-jeans',
    description: 'Classic fit denim jeans with stretch comfort',
    price: 5999,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800',
    ],
    stock: 150,
    rating: 4.5,
    reviews: 278,
    featured: true,
    tags: ['denim', 'casual'],
    variants: [
      { name: 'Size', options: ['28', '30', '32', '34', '36'] },
      { name: 'Color', options: ['Blue', 'Black', 'Gray'] },
    ],
  },
  {
    id: '7',
    name: 'Running Shoes',
    slug: 'running-shoes',
    description: 'Lightweight running shoes with cushioned sole',
    price: 8999,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
    ],
    stock: 80,
    rating: 4.7,
    reviews: 412,
    featured: true,
    tags: ['sports', 'footwear'],
    variants: [
      { name: 'Size', options: ['7', '8', '9', '10', '11', '12'] },
      { name: 'Color', options: ['Black', 'White', 'Red', 'Blue'] },
    ],
  },
  {
    id: '8',
    name: 'Winter Jacket',
    slug: 'winter-jacket',
    description: 'Warm insulated jacket for cold weather',
    price: 14999,
    category: 'clothing',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800',
    ],
    stock: 60,
    rating: 4.6,
    reviews: 189,
    featured: false,
    tags: ['winter', 'outerwear'],
    variants: [
      { name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] },
      { name: 'Color', options: ['Black', 'Navy', 'Gray'] },
    ],
  },
  {
    id: '9',
    name: 'The Great Gatsby',
    slug: 'the-great-gatsby',
    description: 'Classic American novel by F. Scott Fitzgerald',
    price: 1499,
    category: 'books',
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
    ],
    stock: 500,
    rating: 4.8,
    reviews: 1024,
    featured: true,
    tags: ['fiction', 'classic'],
  },
  {
    id: '10',
    name: 'Thinking, Fast and Slow',
    slug: 'thinking-fast-and-slow',
    description: 'Bestselling book on behavioral economics by Daniel Kahneman',
    price: 1899,
    category: 'books',
    images: [
      'https://images.unsplash.com/photo-1589998059171-988d887df646?w=800',
      'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=800',
    ],
    stock: 300,
    rating: 4.7,
    reviews: 856,
    featured: true,
    tags: ['non-fiction', 'psychology'],
  },
  {
    id: '11',
    name: 'Ceramic Plant Pot',
    slug: 'ceramic-plant-pot',
    description: 'Handmade ceramic pot perfect for indoor plants',
    price: 3499,
    category: 'home',
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800',
      'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800',
    ],
    stock: 120,
    rating: 4.5,
    reviews: 234,
    featured: false,
    tags: ['decor', 'plants'],
    variants: [
      { name: 'Size', options: ['Small', 'Medium', 'Large'] },
      { name: 'Color', options: ['White', 'Terracotta', 'Gray', 'Blue'] },
    ],
  },
  {
    id: '12',
    name: 'LED Desk Lamp',
    slug: 'led-desk-lamp',
    description: 'Adjustable LED lamp with touch control and USB charging',
    price: 4999,
    category: 'home',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800',
    ],
    stock: 90,
    rating: 4.4,
    reviews: 167,
    featured: true,
    tags: ['lighting', 'office'],
  },
];

// Helper functions
export const getProducts = (): Product[] => products;

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter((p) => p.category === categoryId);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter((p) => p.featured);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
};

export const getCategories = (): Category[] => categories;

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find((c) => c.id === id);
};
