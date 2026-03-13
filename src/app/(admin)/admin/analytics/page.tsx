'use client';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Users, ShoppingBag, DollarSign } from 'lucide-react';
import { products } from '@/data/products';
import { sellers } from '@/data/sellers';

const monthlyRevenue = [
  { month: 'Jan', revenue: 18000, orders: 45 }, { month: 'Feb', revenue: 22000, orders: 52 },
  { month: 'Mar', revenue: 28000, orders: 61 }, { month: 'Apr', revenue: 32000, orders: 70 },
  { month: 'May', revenue: 38000, orders: 78 }, { month: 'Jun', revenue: 35000, orders: 72 },
  { month: 'Jul', revenue: 42000, orders: 85 }, { month: 'Aug', revenue: 48000, orders: 92 },
  { month: 'Sep', revenue: 52000, orders: 98 }, { month: 'Oct', revenue: 58000, orders: 110 },
  { month: 'Nov', revenue: 72000, orders: 128 }, { month: 'Dec', revenue: 82000, orders: 145 },
];

const userGrowth = [
  { month: 'Jul', users: 320 }, { month: 'Aug', users: 480 },
  { month: 'Sep', users: 620 }, { month: 'Oct', users: 780 },
  { month: 'Nov', users: 980 }, { month: 'Dec', users: 1248 },
];

const categoryBreakdown = [
  { name: 'Clothing', value: 28, color: '#5C0029' },
  { name: 'Food', value: 22, color: '#D4A017' },
  { name: 'Electronics', value: 18, color: '#3B82F6' },
  { name: 'Books', value: 15, color: '#10B981' },
  { name: 'Handmade', value: 12, color: '#F59E0B' },
  { name: 'Accessories', value: 5, color: '#8B5CF6' },
];

const topSellers = [
  { name: 'Crafty Corner', revenue: 42500, orders: 89, products: 3 },
  { name: 'Campus Threads', revenue: 38200, orders: 76, products: 3 },
  { name: 'Sweet Delights', revenue: 35800, orders: 112, products: 2 },
  { name: 'BookBazaar', revenue: 18500, orders: 55, products: 2 },
  { name: 'TechHub EDU', revenue: 15200, orders: 28, products: 2 },
];

const topProducts = products.slice(0, 5).map(p => ({ name: p.name, seller: p.seller.name, sold: Math.floor(Math.random() * 100) + 20, revenue: (p.discountPrice || p.price) * (Math.floor(Math.random() * 100) + 20) }));

export default function AdminAnalyticsPage() {
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Analytics Dashboard</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Platform performance and insights</p></div>

      {/* Key Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Monthly Revenue', value: '৳82,000', change: '+13.9%', icon: DollarSign, color: 'var(--success)', bg: 'var(--success-light)' },
          { label: 'Monthly Orders', value: '145', change: '+13.3%', icon: ShoppingBag, color: 'var(--primary)', bg: 'var(--primary-50)' },
          { label: 'New Users', value: '268', change: '+27.3%', icon: Users, color: 'var(--info)', bg: 'var(--info-light)' },
          { label: 'Conversion Rate', value: '3.8%', change: '+0.5%', icon: TrendingUp, color: 'var(--accent-dark)', bg: 'var(--accent-50)' },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', border: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 'var(--radius)', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon size={22} style={{ color: s.color }} /></div>
                <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 2 }}><TrendingUp size={14} /> {s.change}</span>
              </div>
              <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800 }}>{s.value}</p>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Revenue & Orders Chart */}
      <div style={cardStyle}>
        <h3 style={{ marginBottom: 'var(--space-5)' }}>Revenue & Orders (2025)</h3>
        <div style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5C0029" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#5C0029" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--text-muted)" />
              <YAxis yAxisId="revenue" tick={{ fontSize: 12 }} stroke="var(--text-muted)" tickFormatter={v => `৳${(v / 1000).toFixed(0)}k`} />
              <YAxis yAxisId="orders" orientation="right" tick={{ fontSize: 12 }} stroke="var(--text-muted)" />
              <Tooltip formatter={(v: any, name: any) => [name === 'revenue' ? `৳${Number(v).toLocaleString()}` : v, name === 'revenue' ? 'Revenue' : 'Orders']} />
              <Legend />
              <Area yAxisId="revenue" type="monotone" dataKey="revenue" stroke="#5C0029" strokeWidth={2} fill="url(#revGrad)" name="Revenue" />
              <Area yAxisId="orders" type="monotone" dataKey="orders" stroke="#D4A017" strokeWidth={2} fill="none" name="Orders" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* User Growth */}
        <div style={cardStyle}>
          <h3 style={{ marginBottom: 'var(--space-5)' }}>User Growth</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="var(--text-muted)" />
                <YAxis tick={{ fontSize: 12 }} stroke="var(--text-muted)" />
                <Tooltip formatter={(v: any) => [v, 'Users']} />
                <Bar dataKey="users" fill="#5C0029" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div style={cardStyle}>
          <h3 style={{ marginBottom: 'var(--space-5)' }}>Sales by Category</h3>
          <div style={{ height: 260, display: 'flex', alignItems: 'center' }}>
            <ResponsiveContainer width="60%" height="100%">
              <PieChart>
                <Pie data={categoryBreakdown} cx="50%" cy="50%" outerRadius={100} dataKey="value" stroke="none">
                  {categoryBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {categoryBreakdown.map(c => (
                <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-xs)' }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: c.color, flexShrink: 0 }} />
                  <span>{c.name}</span>
                  <span style={{ fontWeight: 700, marginLeft: 'auto' }}>{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* Top Sellers */}
        <div style={{ ...cardStyle, overflow: 'hidden', padding: 0 }}>
          <div style={{ padding: 'var(--space-5) var(--space-6) var(--space-3)' }}><h3>Top Sellers</h3></div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Seller', 'Revenue', 'Orders', 'Products'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
            <tbody>
              {topSellers.map((s, i) => (
                <tr key={s.name} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                      <span style={{ width: 22, height: 22, borderRadius: '50%', background: i < 3 ? 'var(--accent)' : 'var(--border-light)', color: i < 3 ? 'var(--white)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700 }}>{i + 1}</span>
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>৳{s.revenue.toLocaleString()}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{s.orders}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{s.products}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top Products */}
        <div style={{ ...cardStyle, overflow: 'hidden', padding: 0 }}>
          <div style={{ padding: 'var(--space-5) var(--space-6) var(--space-3)' }}><h3>Top Products</h3></div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Product', 'Seller', 'Units Sold', 'Revenue'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={p.name} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{p.seller}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{p.sold}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>৳{p.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
