'use client';
import { Users, Store, Package, ShoppingBag, DollarSign, Flag, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { orders } from '@/data/orders';
import { products } from '@/data/products';
import { sellers } from '@/data/sellers';
import { formatPrice, formatDate, getStatusColor, getStatusBg } from '@/lib/utils';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Jul', revenue: 28000 }, { month: 'Aug', revenue: 42000 }, { month: 'Sep', revenue: 35000 },
  { month: 'Oct', revenue: 55000 }, { month: 'Nov', revenue: 68000 }, { month: 'Dec', revenue: 82000 },
];

const stats = [
  { label: 'Total Users', value: '1,248', change: '+12.5%', up: true, icon: Users, color: 'var(--primary)', bg: 'var(--primary-50)' },
  { label: 'Active Sellers', value: sellers.length.toString(), change: '+3', up: true, icon: Store, color: 'var(--accent-dark)', bg: 'var(--accent-50)' },
  { label: 'Total Products', value: products.length.toString(), change: '+8', up: true, icon: Package, color: 'var(--info)', bg: 'var(--info-light)' },
  { label: 'Total Revenue', value: '৳3,24,500', change: '+18.2%', up: true, icon: DollarSign, color: 'var(--success)', bg: 'var(--success-light)' },
  { label: 'Pending Orders', value: orders.filter(o => o.status === 'pending').length.toString(), change: '-2', up: false, icon: ShoppingBag, color: 'var(--warning)', bg: 'var(--warning-light)' },
  { label: 'Active Disputes', value: '3', change: '+1', up: true, icon: Flag, color: 'var(--error)', bg: 'var(--error-light)' },
];

export default function AdminOverviewPage() {
  return (
    <div>
      <div className="dashboard-main-header">
        <h1>Admin Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Welcome back, Admin. Here&apos;s what&apos;s happening on the platform.</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius)', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} style={{ color: stat.color }} />
                </div>
                <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: stat.up ? 'var(--success)' : 'var(--error)', display: 'flex', alignItems: 'center', gap: 2 }}>
                  {stat.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />} {stat.change}
                </span>
              </div>
              <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: 'var(--text-primary)' }}>{stat.value}</p>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 2 }}>{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        {/* Revenue Chart */}
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
            <h3>Revenue Overview</h3>
            <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Last 6 months</span>
          </div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5C0029" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#5C0029" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--text-muted)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--text-muted)" tickFormatter={v => `৳${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: any) => [`৳${Number(v).toLocaleString()}`, 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#5C0029" strokeWidth={2} fill="url(#adminRevGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ marginBottom: 'var(--space-5)' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {[
              { label: 'Manage Users', href: '/admin/users', color: 'var(--primary)' },
              { label: 'Review Sellers', href: '/admin/sellers', color: 'var(--accent-dark)' },
              { label: 'Moderate Products', href: '/admin/products', color: 'var(--info)' },
              { label: 'View Reports', href: '/admin/reports', color: 'var(--error)' },
              { label: 'Commission Settings', href: '/admin/commission', color: 'var(--success)' },
              { label: 'View Analytics', href: '/admin/analytics', color: 'var(--primary)' },
            ].map(action => (
              <Link key={action.href} href={action.href} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', fontWeight: 600, color: action.color, transition: 'all 0.2s' }}>
                {action.label} <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginTop: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h3>Recent Orders</h3>
          <Link href="/admin/orders" style={{ fontSize: 'var(--font-sm)', color: 'var(--primary)', fontWeight: 600 }}>View All →</Link>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Order #', 'Customer', 'Date', 'Total', 'Status'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {orders.slice(0, 5).map(o => (
              <tr key={o.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{o.orderNumber}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{o.customerName}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{formatDate(o.createdAt)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(o.total)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(o.status), background: getStatusBg(o.status), textTransform: 'capitalize' }}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
