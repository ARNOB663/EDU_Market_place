'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, Store, Package, Grid3X3, ShoppingBag, CreditCard, Percent, Flag, Star, Home, Bell, Settings, Shield, BarChart3, Menu, X } from 'lucide-react';
import { useState } from 'react';

const icons: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={20} />, Users: <Users size={20} />, Store: <Store size={20} />, Package: <Package size={20} />, Grid3X3: <Grid3X3 size={20} />, ShoppingBag: <ShoppingBag size={20} />, CreditCard: <CreditCard size={20} />, Percent: <Percent size={20} />, Flag: <Flag size={20} />, Star: <Star size={20} />, Home: <Home size={20} />, Bell: <Bell size={20} />, Settings: <Settings size={20} />, Shield: <Shield size={20} />, BarChart3: <BarChart3 size={20} />,
};

const links = [
  { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
  { label: 'Users', href: '/admin/users', icon: 'Users' },
  { label: 'Sellers', href: '/admin/sellers', icon: 'Store' },
  { label: 'Products', href: '/admin/products', icon: 'Package' },
  { label: 'Categories', href: '/admin/categories', icon: 'Grid3X3' },
  { label: 'Orders', href: '/admin/orders', icon: 'ShoppingBag' },
  { label: 'Payments', href: '/admin/payments', icon: 'CreditCard' },
  { label: 'Commission', href: '/admin/commission', icon: 'Percent' },
  { label: 'Reports', href: '/admin/reports', icon: 'Flag' },
  { label: 'Reviews', href: '/admin/reviews', icon: 'Star' },
  { label: 'Homepage', href: '/admin/homepage', icon: 'Home' },
  { label: 'Notifications', href: '/admin/notifications', icon: 'Bell' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
  { label: 'Roles', href: '/admin/roles', icon: 'Shield' },
  { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-section">
          <div className="sidebar-label" style={{ color: 'var(--error)' }}>Admin Panel</div>
          {links.map(link => (
            <Link key={link.href} href={link.href} className={`sidebar-link ${pathname === link.href ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}>
              {icons[link.icon]} {link.label}
            </Link>
          ))}
        </div>
      </aside>
      <div className="dashboard-main">
        <button className="hide-desktop" onClick={() => setSidebarOpen(!sidebarOpen)} style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}>
          {sidebarOpen ? <X size={16} /> : <Menu size={16} />} Menu
        </button>
        {children}
      </div>
    </div>
  );
}
