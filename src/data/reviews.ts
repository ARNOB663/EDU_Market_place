export interface Review {
  id: string;
  productId: string;
  productName: string;
  customerId: string;
  customerName: string;
  customerAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful: number;
}

export const reviews: Review[] = [
  {
    id: 'r1', productId: 'p1', productName: 'Handcrafted Leather Journal', customerId: 'u1', customerName: 'Tanha Akter', customerAvatar: '/images/users/user1.jpg',
    rating: 5, comment: 'Absolutely beautiful journal! The leather quality is amazing and the pages are perfect for my fountain pen. Fast delivery too!', createdAt: '2025-12-12', helpful: 8,
  },
  {
    id: 'r2', productId: 'p2', productName: 'Campus Hoodie - EDU Edition', customerId: 'u2', customerName: 'Rafiqul Islam', customerAvatar: '/images/users/user2.jpg',
    rating: 4, comment: 'Great quality hoodie. The EDU crest looks premium. Only giving 4 stars because the sizing runs slightly large.', createdAt: '2025-12-19', helpful: 5,
  },
  {
    id: 'r3', productId: 'p3', productName: 'Homemade Chocolate Box (12 pcs)', customerId: 'u3', customerName: 'Nusrat Jahan', customerAvatar: '/images/users/user3.jpg',
    rating: 5, comment: 'Best chocolates I\'ve ever had! You can taste the quality. Bought these as a gift and everyone loved them.', createdAt: '2025-12-15', helpful: 12,
  },
  {
    id: 'r4', productId: 'p5', productName: 'Data Structures & Algorithms Textbook', customerId: 'u4', customerName: 'Arif Hossain', customerAvatar: '/images/users/user4.jpg',
    rating: 5, comment: 'Essential book for CSE students. Clear explanations and excellent practice problems. Saved a lot compared to bookstore prices.', createdAt: '2025-11-20', helpful: 15,
  },
  {
    id: 'r5', productId: 'p4', productName: 'Wireless Earbuds Pro', customerId: 'u1', customerName: 'Tanha Akter', customerAvatar: '/images/users/user1.jpg',
    rating: 4, comment: 'Good sound quality for the price. Battery life is impressive. ANC could be better but still a solid purchase.', createdAt: '2025-12-22', helpful: 3,
  },
  {
    id: 'r6', productId: 'p1', productName: 'Handcrafted Leather Journal', customerId: 'u3', customerName: 'Nusrat Jahan', customerAvatar: '/images/users/user3.jpg',
    rating: 5, comment: 'Bought my second one! Perfect for sketching and planning. Love supporting fellow EDU students.', createdAt: '2025-12-18', helpful: 6,
  },
];

export function getReviewsByProduct(productId: string): Review[] {
  return reviews.filter(r => r.productId === productId);
}

export function getReviewsByCustomer(customerId: string): Review[] {
  return reviews.filter(r => r.customerId === customerId);
}
