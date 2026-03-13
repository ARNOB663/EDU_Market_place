export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  categorySlug: string;
  images: string[];
  seller: {
    id: string;
    name: string;
    slug: string;
    verified: boolean;
    avatar: string;
  };
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  specifications?: Record<string, string>;
  tags: string[];
  createdAt: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Handcrafted Leather Journal',
    slug: 'handcrafted-leather-journal',
    description: 'A beautifully handcrafted leather journal made by EDU students. Perfect for note-taking, journaling, and sketching. Features 200 pages of premium cream-colored paper with a durable leather cover.',
    price: 850,
    discountPrice: 699,
    category: 'Handmade Crafts',
    categorySlug: 'handmade-crafts',
    images: ['/images/products/journal-1.jpg', '/images/products/journal-2.jpg'],
    seller: { id: 's1', name: 'Crafty Corner', slug: 'crafty-corner', verified: true, avatar: '/images/sellers/seller1.jpg' },
    rating: 4.8,
    reviewCount: 42,
    stock: 15,
    sku: 'HC-LJ-001',
    specifications: { 'Pages': '200', 'Cover': 'Genuine Leather', 'Size': 'A5', 'Paper Type': 'Cream, 100gsm' },
    tags: ['journal', 'leather', 'handmade', 'stationery'],
    createdAt: '2025-12-01',
    featured: true,
  },
  {
    id: 'p2',
    name: 'Campus Hoodie - EDU Edition',
    slug: 'campus-hoodie-edu-edition',
    description: 'Premium quality hoodie featuring the East Delta University crest. Made from 100% organic cotton with a cozy fleece interior. Available in multiple sizes.',
    price: 1800,
    discountPrice: 1499,
    category: 'Clothing',
    categorySlug: 'clothing',
    images: ['/images/products/hoodie-1.jpg', '/images/products/hoodie-2.jpg'],
    seller: { id: 's2', name: 'Campus Threads', slug: 'campus-threads', verified: true, avatar: '/images/sellers/seller2.jpg' },
    rating: 4.6,
    reviewCount: 78,
    stock: 45,
    sku: 'CT-CH-002',
    specifications: { 'Material': '100% Organic Cotton', 'Fit': 'Regular', 'Sizes': 'S, M, L, XL, XXL' },
    tags: ['hoodie', 'clothing', 'university', 'casual'],
    createdAt: '2025-11-15',
    featured: true,
  },
  {
    id: 'p3',
    name: 'Homemade Chocolate Box (12 pcs)',
    slug: 'homemade-chocolate-box',
    description: 'Artisan chocolate truffles handmade using premium Belgian cocoa. Assorted flavors including dark, milk, caramel, and hazelnut. Perfect gift for any occasion.',
    price: 650,
    category: 'Food',
    categorySlug: 'food',
    images: ['/images/products/chocolate-1.jpg', '/images/products/chocolate-2.jpg'],
    seller: { id: 's3', name: 'Sweet Delights', slug: 'sweet-delights', verified: true, avatar: '/images/sellers/seller3.jpg' },
    rating: 4.9,
    reviewCount: 156,
    stock: 30,
    sku: 'SD-CB-003',
    specifications: { 'Pieces': '12', 'Flavors': 'Assorted', 'Weight': '250g', 'Shelf Life': '30 days' },
    tags: ['chocolate', 'food', 'handmade', 'gift'],
    createdAt: '2025-12-10',
    featured: true,
  },
  {
    id: 'p4',
    name: 'Wireless Earbuds Pro',
    slug: 'wireless-earbuds-pro',
    description: 'High-quality wireless earbuds with active noise cancellation. 24-hour battery life with charging case. IPX5 water resistance rating.',
    price: 2500,
    discountPrice: 1999,
    category: 'Electronics',
    categorySlug: 'electronics',
    images: ['/images/products/earbuds-1.jpg', '/images/products/earbuds-2.jpg'],
    seller: { id: 's4', name: 'TechHub EDU', slug: 'techhub-edu', verified: false, avatar: '/images/sellers/seller4.jpg' },
    rating: 4.3,
    reviewCount: 34,
    stock: 20,
    sku: 'TH-WE-004',
    specifications: { 'Battery': '24 hours', 'Connectivity': 'Bluetooth 5.3', 'Water Resistance': 'IPX5', 'Driver': '10mm' },
    tags: ['earbuds', 'wireless', 'electronics', 'audio'],
    createdAt: '2025-11-20',
    featured: true,
  },
  {
    id: 'p5',
    name: 'Data Structures & Algorithms Textbook',
    slug: 'dsa-textbook',
    description: 'Comprehensive guide to Data Structures and Algorithms by Prof. Rahman. Used in CSE courses at East Delta University. Includes solved examples and practice problems.',
    price: 500,
    discountPrice: 350,
    category: 'Books',
    categorySlug: 'books',
    images: ['/images/products/book-1.jpg', '/images/products/book-2.jpg'],
    seller: { id: 's5', name: 'BookBazaar', slug: 'bookbazaar', verified: true, avatar: '/images/sellers/seller5.jpg' },
    rating: 4.7,
    reviewCount: 89,
    stock: 50,
    sku: 'BB-DSA-005',
    specifications: { 'Author': 'Prof. Rahman', 'Pages': '450', 'Edition': '3rd', 'Language': 'English' },
    tags: ['textbook', 'cse', 'dsa', 'programming'],
    createdAt: '2025-10-05',
    featured: true,
  },
  {
    id: 'p6',
    name: 'Handmade Beaded Bracelet Set',
    slug: 'handmade-beaded-bracelet-set',
    description: 'Set of 3 unique beaded bracelets handcrafted by EDU art students. Each set is one-of-a-kind with a combination of glass beads, wooden beads, and metal accents.',
    price: 450,
    category: 'Accessories',
    categorySlug: 'accessories',
    images: ['/images/products/bracelet-1.jpg', '/images/products/bracelet-2.jpg'],
    seller: { id: 's1', name: 'Crafty Corner', slug: 'crafty-corner', verified: true, avatar: '/images/sellers/seller1.jpg' },
    rating: 4.5,
    reviewCount: 28,
    stock: 25,
    sku: 'CC-BB-006',
    tags: ['bracelet', 'handmade', 'accessories', 'jewelry'],
    createdAt: '2025-12-05',
  },
  {
    id: 'p7',
    name: 'Campus Tote Bag',
    slug: 'campus-tote-bag',
    description: 'Eco-friendly canvas tote bag with EDU-inspired prints. Spacious enough for books, laptops, and daily essentials. Reinforced stitching for durability.',
    price: 550,
    discountPrice: 450,
    category: 'Accessories',
    categorySlug: 'accessories',
    images: ['/images/products/tote-1.jpg', '/images/products/tote-2.jpg'],
    seller: { id: 's2', name: 'Campus Threads', slug: 'campus-threads', verified: true, avatar: '/images/sellers/seller2.jpg' },
    rating: 4.4,
    reviewCount: 52,
    stock: 35,
    sku: 'CT-TB-007',
    tags: ['bag', 'tote', 'canvas', 'eco-friendly'],
    createdAt: '2025-11-25',
  },
  {
    id: 'p8',
    name: 'Spicy Beef Jerky (Premium Pack)',
    slug: 'spicy-beef-jerky-premium',
    description: 'Handmade spicy beef jerky, slow-dried with special blend of spices. High protein snack perfect for students on the go.',
    price: 400,
    category: 'Food',
    categorySlug: 'food',
    images: ['/images/products/jerky-1.jpg', '/images/products/jerky-2.jpg'],
    seller: { id: 's3', name: 'Sweet Delights', slug: 'sweet-delights', verified: true, avatar: '/images/sellers/seller3.jpg' },
    rating: 4.6,
    reviewCount: 67,
    stock: 40,
    sku: 'SD-BJ-008',
    tags: ['snack', 'food', 'spicy', 'protein'],
    createdAt: '2025-12-15',
  },
  {
    id: 'p9',
    name: 'USB-C Hub 7-in-1',
    slug: 'usb-c-hub-7-in-1',
    description: 'Multi-functional USB-C hub with HDMI, USB 3.0, SD card reader, and PD charging. Essential for student laptops and presentations.',
    price: 1800,
    discountPrice: 1450,
    category: 'Electronics',
    categorySlug: 'electronics',
    images: ['/images/products/hub-1.jpg', '/images/products/hub-2.jpg'],
    seller: { id: 's4', name: 'TechHub EDU', slug: 'techhub-edu', verified: false, avatar: '/images/sellers/seller4.jpg' },
    rating: 4.2,
    reviewCount: 19,
    stock: 15,
    sku: 'TH-UH-009',
    tags: ['usb', 'hub', 'electronics', 'laptop'],
    createdAt: '2025-11-10',
  },
  {
    id: 'p10',
    name: 'Photography 101 Handbook',
    slug: 'photography-101-handbook',
    description: 'A beginner-friendly guide to photography written by an EDU media studies student. Covers composition, lighting, editing software, and portfolio building.',
    price: 350,
    category: 'Books',
    categorySlug: 'books',
    images: ['/images/products/photo-book-1.jpg'],
    seller: { id: 's5', name: 'BookBazaar', slug: 'bookbazaar', verified: true, avatar: '/images/sellers/seller5.jpg' },
    rating: 4.8,
    reviewCount: 31,
    stock: 20,
    sku: 'BB-PH-010',
    tags: ['photography', 'book', 'guide', 'creative'],
    createdAt: '2025-10-20',
  },
  {
    id: 'p11',
    name: 'Custom Phone Case - EDU Design',
    slug: 'custom-phone-case-edu',
    description: 'Custom designed phone case with EDU-themed artwork, available for all major smartphone models. Shock-absorbent TPU material.',
    price: 350,
    discountPrice: 280,
    category: 'Accessories',
    categorySlug: 'accessories',
    images: ['/images/products/case-1.jpg'],
    seller: { id: 's1', name: 'Crafty Corner', slug: 'crafty-corner', verified: true, avatar: '/images/sellers/seller1.jpg' },
    rating: 4.3,
    reviewCount: 44,
    stock: 60,
    sku: 'CC-PC-011',
    tags: ['phone case', 'custom', 'accessories'],
    createdAt: '2025-12-20',
  },
  {
    id: 'p12',
    name: 'Graphic Design T-Shirt Pack',
    slug: 'graphic-design-tshirt-pack',
    description: 'Pack of 3 premium cotton t-shirts with unique graphic designs by EDU art students. Available in S to XXL.',
    price: 1200,
    discountPrice: 999,
    category: 'Clothing',
    categorySlug: 'clothing',
    images: ['/images/products/tshirt-1.jpg'],
    seller: { id: 's2', name: 'Campus Threads', slug: 'campus-threads', verified: true, avatar: '/images/sellers/seller2.jpg' },
    rating: 4.5,
    reviewCount: 63,
    stock: 30,
    sku: 'CT-TP-012',
    tags: ['tshirt', 'clothing', 'graphic', 'fashion'],
    createdAt: '2025-11-30',
    featured: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.categorySlug === categorySlug);
}

export function getProductsBySeller(sellerSlug: string): Product[] {
  return products.filter(p => p.seller.slug === sellerSlug);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    p.category.toLowerCase().includes(q)
  );
}
