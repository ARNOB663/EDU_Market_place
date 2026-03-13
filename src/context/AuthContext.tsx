'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

type UserRole = 'guest' | 'customer' | 'seller' | 'admin';

interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

const mockUsers: Record<string, AuthUser> = {
  customer: { id: 'u1', name: 'Tanha Akter', email: 'tanha@student.edu.bd', avatar: '/images/users/user1.jpg', role: 'customer' },
  seller: { id: 's1', name: 'Crafty Corner', email: 'crafty@edu.bd', avatar: '/images/sellers/seller1.jpg', role: 'seller' },
  admin: { id: 'u5', name: 'Admin User', email: 'admin@edumarketplace.com', avatar: '/images/users/admin.jpg', role: 'admin' },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback((role: UserRole) => {
    if (role === 'guest') {
      setUser(null);
      return;
    }
    setUser(mockUsers[role] || null);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    if (role === 'guest') {
      setUser(null);
      return;
    }
    setUser(mockUsers[role] || null);
  }, []);

  const role = user?.role || 'guest';
  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{ user, role, isAuthenticated, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
