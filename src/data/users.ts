export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: 'customer' | 'seller' | 'admin';
  joinedAt: string;
  status: 'active' | 'suspended' | 'banned';
}

export const users: User[] = [
  { id: 'u1', name: 'Tanha Akter', email: 'tanha@student.edu.bd', phone: '+880 1745-123456', avatar: '/images/users/user1.jpg', role: 'customer', joinedAt: '2024-09-01', status: 'active' },
  { id: 'u2', name: 'Rafiqul Islam', email: 'rafiq@student.edu.bd', phone: '+880 1832-234567', avatar: '/images/users/user2.jpg', role: 'customer', joinedAt: '2024-10-15', status: 'active' },
  { id: 'u3', name: 'Nusrat Jahan', email: 'nusrat@gmail.com', phone: '+880 1956-345678', avatar: '/images/users/user3.jpg', role: 'customer', joinedAt: '2024-11-20', status: 'active' },
  { id: 'u4', name: 'Arif Hossain', email: 'arif@student.edu.bd', phone: '+880 1678-456789', avatar: '/images/users/user4.jpg', role: 'customer', joinedAt: '2024-08-10', status: 'active' },
  { id: 'u5', name: 'Admin User', email: 'admin@edumarketplace.com', phone: '+880 1700-000000', avatar: '/images/users/admin.jpg', role: 'admin', joinedAt: '2024-01-01', status: 'active' },
  { id: 'u6', name: 'Sabrina Rahman', email: 'sabrina@student.edu.bd', phone: '+880 1890-567890', avatar: '/images/users/user5.jpg', role: 'customer', joinedAt: '2025-01-05', status: 'suspended' },
];
