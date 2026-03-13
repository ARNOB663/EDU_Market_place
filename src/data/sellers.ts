export interface Seller {
  id: string;
  name: string;
  slug: string;
  description: string;
  avatar: string;
  banner: string;
  verified: boolean;
  department: string;
  studentId: string;
  rating: number;
  reviewCount: number;
  productCount: number;
  totalSales: number;
  joinedAt: string;
  contactEmail: string;
  phone: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
  };
}

export const sellers: Seller[] = [
  {
    id: 's1',
    name: 'Crafty Corner',
    slug: 'crafty-corner',
    description: 'Handmade crafts, custom jewelry, and unique accessories. Every piece tells a story of creativity and passion from East Delta art students.',
    avatar: '/images/sellers/seller1.jpg',
    banner: '/images/sellers/banner1.jpg',
    verified: true,
    department: 'Fine Arts',
    studentId: 'EDU-2024-0142',
    rating: 4.8,
    reviewCount: 124,
    productCount: 18,
    totalSales: 342,
    joinedAt: '2024-06-15',
    contactEmail: 'crafty@edu.bd',
    phone: '+880 1712-345678',
    socialLinks: { instagram: '@craftycorner_edu' },
  },
  {
    id: 's2',
    name: 'Campus Threads',
    slug: 'campus-threads',
    description: 'Premium university merchandise and custom apparel designed by fashion design students. Quality fabrics, unique designs, campus pride.',
    avatar: '/images/sellers/seller2.jpg',
    banner: '/images/sellers/banner2.jpg',
    verified: true,
    department: 'Fashion Design',
    studentId: 'EDU-2023-0089',
    rating: 4.6,
    reviewCount: 198,
    productCount: 24,
    totalSales: 567,
    joinedAt: '2024-03-20',
    contactEmail: 'threads@edu.bd',
    phone: '+880 1812-456789',
    socialLinks: { instagram: '@campusthreads', facebook: 'campusthreads.edu' },
  },
  {
    id: 's3',
    name: 'Sweet Delights',
    slug: 'sweet-delights',
    description: 'Homemade chocolates, baked goods, and gourmet snacks. All made with love and premium ingredients from our campus kitchen.',
    avatar: '/images/sellers/seller3.jpg',
    banner: '/images/sellers/banner3.jpg',
    verified: true,
    department: 'Business Administration',
    studentId: 'EDU-2024-0213',
    rating: 4.9,
    reviewCount: 267,
    productCount: 12,
    totalSales: 890,
    joinedAt: '2024-01-10',
    contactEmail: 'sweetdelights@edu.bd',
    phone: '+880 1912-567890',
  },
  {
    id: 's4',
    name: 'TechHub EDU',
    slug: 'techhub-edu',
    description: 'Affordable tech gadgets and accessories for students. Quality electronics at student-friendly prices.',
    avatar: '/images/sellers/seller4.jpg',
    banner: '/images/sellers/banner4.jpg',
    verified: false,
    department: 'Computer Science',
    studentId: 'EDU-2024-0301',
    rating: 4.2,
    reviewCount: 53,
    productCount: 8,
    totalSales: 124,
    joinedAt: '2024-09-01',
    contactEmail: 'techhub@edu.bd',
    phone: '+880 1612-678901',
  },
  {
    id: 's5',
    name: 'BookBazaar',
    slug: 'bookbazaar',
    description: 'Your one-stop shop for textbooks, study materials, and academic resources. New and pre-owned books at the best prices.',
    avatar: '/images/sellers/seller5.jpg',
    banner: '/images/sellers/banner5.jpg',
    verified: true,
    department: 'English Literature',
    studentId: 'EDU-2023-0156',
    rating: 4.7,
    reviewCount: 145,
    productCount: 35,
    totalSales: 423,
    joinedAt: '2024-02-15',
    contactEmail: 'bookbazaar@edu.bd',
    phone: '+880 1512-789012',
    socialLinks: { facebook: 'bookbazaar.edu' },
  },
];

export function getSellerBySlug(slug: string): Seller | undefined {
  return sellers.find(s => s.slug === slug);
}

export function getSellerById(id: string): Seller | undefined {
  return sellers.find(s => s.id === id);
}

export function getVerifiedSellers(): Seller[] {
  return sellers.filter(s => s.verified);
}
