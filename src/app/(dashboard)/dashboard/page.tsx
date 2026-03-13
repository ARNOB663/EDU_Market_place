import Link from 'next/link';
import { ShoppingBag, Clock, CheckCircle, Heart, Package, Star, Bell } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div>
      <div className="dashboard-main-header"><h1>Welcome back, Tanha! 👋</h1><p>Here&apos;s an overview of your account activity</p></div>

      {/* Stat Cards */}
      <div className="stat-grid" style={{ marginBottom: 'var(--space-8)' }}>
        {[
          { icon: <ShoppingBag size={22} />, label: 'Total Orders', value: '12', color: 'primary' },
          { icon: <Clock size={22} />, label: 'Pending Orders', value: '2', color: 'warning' },
          { icon: <CheckCircle size={22} />, label: 'Completed', value: '9', color: 'success' },
          { icon: <Heart size={22} />, label: 'Wishlist Items', value: '5', color: 'error' },
        ].map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-header"><div className={`stat-card-icon ${stat.color}`}>{stat.icon}</div></div>
            <div className="stat-card-value">{stat.value}</div>
            <div className="stat-card-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h2 style={{ fontSize: 'var(--font-lg)' }}>Recent Orders</h2>
          <Link href="/dashboard/orders" style={{ color: 'var(--primary)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>View All</Link>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
              {['Order #', 'Date', 'Items', 'Total', 'Status'].map(h => (
                <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { id: 'EDM-2025-003', date: 'Dec 22, 2025', items: 2, total: '৳2,409', status: 'Pending', color: 'var(--warning)', bg: 'var(--warning-light)' },
              { id: 'EDM-2025-001', date: 'Dec 10, 2025', items: 2, total: '৳2,108', status: 'Delivered', color: 'var(--success)', bg: 'var(--success-light)' },
            ].map((order, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}><Link href={`/dashboard/orders/${order.id}`} style={{ color: 'var(--primary)' }}>{order.id}</Link></td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.date}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.items} items</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{order.total}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}><span style={{ padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: '12px', fontWeight: 600, color: order.color, background: order.bg }}>{order.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Activity */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
        <h2 style={{ fontSize: 'var(--font-lg)', marginBottom: 'var(--space-4)' }}>Recent Activity</h2>
        {[
          { icon: <Package size={16} />, text: 'Your order EDM-2025-003 is being processed', time: '2 hours ago' },
          { icon: <Star size={16} />, text: 'You left a review for "Wireless Earbuds Pro"', time: 'Yesterday' },
          { icon: <Bell size={16} />, text: 'New promotion: Free shipping on orders above ৳2,000!', time: '3 days ago' },
        ].map((a, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: i < 2 ? '1px solid var(--border-light)' : 'none' }}>
            <div style={{ width: 32, height: 32, borderRadius: 'var(--radius-full)', background: 'var(--primary-50)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{a.icon}</div>
            <div style={{ flex: 1 }}><p style={{ fontSize: 'var(--font-sm)' }}>{a.text}</p><p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{a.time}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
