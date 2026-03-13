'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Store, Package, ShoppingBag, BarChart3, Wallet, Star, Bell, Plus, Menu, X } from 'lucide-react';
import { useState } from 'react';

const icons: Record<string, React.ReactNode> = { LayoutDashboard: <LayoutDashboard size={20} />, Store: <Store size={20} />, Package: <Package size={20} />, ShoppingBag: <ShoppingBag size={20} />, BarChart3: <BarChart3 size={20} />, Wallet: <Wallet size={20} />, Star: <Star size={20} />, Bell: <Bell size={20} />, Plus: <Plus size={20} /> };
const links = [
  { label: 'Dashboard', href: '/seller', icon: 'LayoutDashboard' },
  { label: 'My Store', href: '/seller/store', icon: 'Store' },
  { label: 'Products', href: '/seller/products', icon: 'Package' },
  { label: 'Add Product', href: '/seller/products/add', icon: 'Plus' },
  { label: 'Orders', href: '/seller/orders', icon: 'ShoppingBag' },
  { label: 'Analytics', href: '/seller/analytics', icon: 'BarChart3' },
  { label: 'Earnings', href: '/seller/earnings', icon: 'Wallet' },
  { label: 'Reviews', href: '/seller/reviews', icon: 'Star' },
  { label: 'Notifications', href: '/seller/notifications', icon: 'Bell' },
];

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-section">
          <div className="sidebar-label">Seller Dashboard</div>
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
