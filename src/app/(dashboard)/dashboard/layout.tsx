'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, User, ShoppingBag, MapPin, Heart, Star, Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';

const icons: Record<string, React.ReactNode> = { LayoutDashboard: <LayoutDashboard size={20} />, User: <User size={20} />, ShoppingBag: <ShoppingBag size={20} />, MapPin: <MapPin size={20} />, Heart: <Heart size={20} />, Star: <Star size={20} />, Bell: <Bell size={20} /> };
const links = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'My Profile', href: '/dashboard/profile', icon: 'User' },
  { label: 'My Orders', href: '/dashboard/orders', icon: 'ShoppingBag' },
  { label: 'Addresses', href: '/dashboard/addresses', icon: 'MapPin' },
  { label: 'Wishlist', href: '/dashboard/wishlist', icon: 'Heart' },
  { label: 'Reviews', href: '/dashboard/reviews', icon: 'Star' },
  { label: 'Notifications', href: '/dashboard/notifications', icon: 'Bell' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-section">
          <div className="sidebar-label">Customer Dashboard</div>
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
