export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded';
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    area: string;
  };
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  sellerId: string;
  sellerName: string;
  quantity: number;
  price: number;
  total: number;
}

export const orders: Order[] = [
  {
    id: 'o1',
    orderNumber: 'EDM-2025-001',
    customerId: 'u1',
    customerName: 'Tanha Akter',
    customerEmail: 'tanha@student.edu.bd',
    items: [
      { productId: 'p1', productName: 'Handcrafted Leather Journal', productImage: '/images/products/journal-1.jpg', sellerId: 's1', sellerName: 'Crafty Corner', quantity: 2, price: 699, total: 1398 },
      { productId: 'p3', productName: 'Homemade Chocolate Box (12 pcs)', productImage: '/images/products/chocolate-1.jpg', sellerId: 's3', sellerName: 'Sweet Delights', quantity: 1, price: 650, total: 650 },
    ],
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'bKash',
    subtotal: 2048,
    shippingFee: 60,
    total: 2108,
    shippingAddress: { name: 'Tanha Akter', phone: '+880 1745-123456', address: 'EDU Campus, Block A, Room 204', city: 'Chittagong', area: 'Nandankanan' },
    createdAt: '2025-12-10T10:30:00Z',
    updatedAt: '2025-12-14T16:00:00Z',
  },
  {
    id: 'o2',
    orderNumber: 'EDM-2025-002',
    customerId: 'u2',
    customerName: 'Rafiqul Islam',
    customerEmail: 'rafiq@student.edu.bd',
    items: [
      { productId: 'p2', productName: 'Campus Hoodie - EDU Edition', productImage: '/images/products/hoodie-1.jpg', sellerId: 's2', sellerName: 'Campus Threads', quantity: 1, price: 1499, total: 1499 },
    ],
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'Nagad',
    subtotal: 1499,
    shippingFee: 80,
    total: 1579,
    shippingAddress: { name: 'Rafiqul Islam', phone: '+880 1832-234567', address: '15/A, Agrabad R/A', city: 'Chittagong', area: 'Agrabad' },
    createdAt: '2025-12-18T14:20:00Z',
    updatedAt: '2025-12-20T09:00:00Z',
  },
  {
    id: 'o3',
    orderNumber: 'EDM-2025-003',
    customerId: 'u1',
    customerName: 'Tanha Akter',
    customerEmail: 'tanha@student.edu.bd',
    items: [
      { productId: 'p5', productName: 'Data Structures & Algorithms Textbook', productImage: '/images/products/book-1.jpg', sellerId: 's5', sellerName: 'BookBazaar', quantity: 1, price: 350, total: 350 },
      { productId: 'p4', productName: 'Wireless Earbuds Pro', productImage: '/images/products/earbuds-1.jpg', sellerId: 's4', sellerName: 'TechHub EDU', quantity: 1, price: 1999, total: 1999 },
    ],
    status: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'Cash on Delivery',
    subtotal: 2349,
    shippingFee: 60,
    total: 2409,
    shippingAddress: { name: 'Tanha Akter', phone: '+880 1745-123456', address: 'EDU Campus, Block A, Room 204', city: 'Chittagong', area: 'Nandankanan' },
    createdAt: '2025-12-22T08:45:00Z',
    updatedAt: '2025-12-22T08:45:00Z',
  },
  {
    id: 'o4',
    orderNumber: 'EDM-2025-004',
    customerId: 'u3',
    customerName: 'Nusrat Jahan',
    customerEmail: 'nusrat@gmail.com',
    items: [
      { productId: 'p6', productName: 'Handmade Beaded Bracelet Set', productImage: '/images/products/bracelet-1.jpg', sellerId: 's1', sellerName: 'Crafty Corner', quantity: 3, price: 450, total: 1350 },
    ],
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'bKash',
    subtotal: 1350,
    shippingFee: 100,
    total: 1450,
    shippingAddress: { name: 'Nusrat Jahan', phone: '+880 1956-345678', address: '22 Kazir Dewri', city: 'Chittagong', area: 'Kazir Dewri' },
    createdAt: '2025-12-21T11:15:00Z',
    updatedAt: '2025-12-21T15:30:00Z',
  },
  {
    id: 'o5',
    orderNumber: 'EDM-2025-005',
    customerId: 'u4',
    customerName: 'Arif Hossain',
    customerEmail: 'arif@student.edu.bd',
    items: [
      { productId: 'p12', productName: 'Graphic Design T-Shirt Pack', productImage: '/images/products/tshirt-1.jpg', sellerId: 's2', sellerName: 'Campus Threads', quantity: 1, price: 999, total: 999 },
      { productId: 'p8', productName: 'Spicy Beef Jerky (Premium Pack)', productImage: '/images/products/jerky-1.jpg', sellerId: 's3', sellerName: 'Sweet Delights', quantity: 2, price: 400, total: 800 },
    ],
    status: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'Nagad',
    subtotal: 1799,
    shippingFee: 60,
    total: 1859,
    shippingAddress: { name: 'Arif Hossain', phone: '+880 1678-456789', address: 'EDU Campus, Block C, Room 312', city: 'Chittagong', area: 'Nandankanan' },
    createdAt: '2025-12-19T09:30:00Z',
    updatedAt: '2025-12-20T12:00:00Z',
    notes: 'Customer requested cancellation due to change of mind.',
  },
];

export function getOrderById(id: string): Order | undefined {
  return orders.find(o => o.id === id);
}

export function getOrdersByCustomer(customerId: string): Order[] {
  return orders.filter(o => o.customerId === customerId);
}

export function getOrdersBySeller(sellerId: string): Order[] {
  return orders.filter(o => o.items.some(item => item.sellerId === sellerId));
}
