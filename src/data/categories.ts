export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
  image: string;
}

export const categories: Category[] = [
  {
    id: 'c1',
    name: 'Clothing',
    slug: 'clothing',
    description: 'University merch, custom apparel, and fashion by student designers',
    icon: 'Shirt',
    productCount: 45,
    image: '/images/categories/clothing.jpg',
  },
  {
    id: 'c2',
    name: 'Handmade Crafts',
    slug: 'handmade-crafts',
    description: 'Unique handcrafted items by talented EDU artisans',
    icon: 'Palette',
    productCount: 32,
    image: '/images/categories/crafts.jpg',
  },
  {
    id: 'c3',
    name: 'Food',
    slug: 'food',
    description: 'Homemade treats, snacks, and specialty food products',
    icon: 'UtensilsCrossed',
    productCount: 28,
    image: '/images/categories/food.jpg',
  },
  {
    id: 'c4',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Tech gadgets, accessories, and refurbished electronics',
    icon: 'Laptop',
    productCount: 19,
    image: '/images/categories/electronics.jpg',
  },
  {
    id: 'c5',
    name: 'Books',
    slug: 'books',
    description: 'Textbooks, study guides, novels, and reference materials',
    icon: 'BookOpen',
    productCount: 67,
    image: '/images/categories/books.jpg',
  },
  {
    id: 'c6',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Bags, jewelry, phone cases, and more student-made accessories',
    icon: 'Watch',
    productCount: 38,
    image: '/images/categories/accessories.jpg',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}
