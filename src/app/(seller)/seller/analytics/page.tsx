'use client';
import { TrendingUp, Eye, ShoppingBag, Users, Calendar } from 'lucide-react';

const monthlyData = [
  { month: 'Jul', sales: 12, revenue: 8500 }, { month: 'Aug', sales: 18, revenue: 12300 }, { month: 'Sep', sales: 15, revenue: 10800 },
  { month: 'Oct', sales: 22, revenue: 16400 }, { month: 'Nov', sales: 28, revenue: 21200 }, { month: 'Dec', sales: 35, revenue: 28600 },
];
const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));

export default function AnalyticsPage() {
  return (
    <div>
      <div className="dashboard-main-header"><h1>Analytics</h1><p>Track your store performance and sales trends</p></div>

      <div className="stat-grid" style={{ marginBottom: 'var(--space-8)' }}>
        {[
          { icon: <Eye size={22} />, label: 'Store Views', value: '2,456', sub: 'This month', color: 'primary' },
          { icon: <ShoppingBag size={22} />, label: 'Total Sales', value: '47', sub: 'All time', color: 'success' },
          { icon: <TrendingUp size={22} />, label: 'Revenue', value: '৳42,350', sub: 'All time', color: 'warning' },
          { icon: <Users size={22} />, label: 'Unique Customers', value: '38', sub: 'All time', color: 'info' },
        ].map((s, i) => (
          <div key={i} className="stat-card"><div className="stat-card-header"><div className={`stat-card-icon ${s.color}`}>{s.icon}</div></div><div className="stat-card-value">{s.value}</div><div className="stat-card-label">{s.label}</div><div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-1)' }}>{s.sub}</div></div>
        ))}
      </div>

      {/* Revenue Chart (CSS bars) */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
        <h3 style={{ marginBottom: 'var(--space-6)' }}>Monthly Revenue (Last 6 Months)</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'var(--space-4)', height: 200 }}>
          {monthlyData.map((d, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600 }}>৳{(d.revenue / 1000).toFixed(1)}k</span>
              <div style={{ width: '100%', height: `${(d.revenue / maxRevenue) * 160}px`, background: 'linear-gradient(to top, var(--primary), var(--primary-light))', borderRadius: 'var(--radius) var(--radius) 0 0', transition: 'height 0.5s ease' }} />
              <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{d.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Products & Categories */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Top Selling Products</h3>
          {[{ name: 'Custom T-Shirt', sold: 24, rev: '৳19,176' }, { name: 'Hoodie Premium', sold: 18, rev: '৳36,000' }, { name: 'Casual Polo Shirt', sold: 12, rev: '৳10,788' }].map((p, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3) 0', borderBottom: i < 2 ? '1px solid var(--border-light)' : 'none' }}>
              <div><p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{p.name}</p><p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{p.sold} units sold</p></div>
              <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 'var(--font-sm)' }}>{p.rev}</span>
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Performance Overview</h3>
          {[{ label: 'Conversion Rate', value: '4.2%', bar: 42 }, { label: 'Avg Order Value', value: '৳901', bar: 60 }, { label: 'Repeat Customers', value: '28%', bar: 28 }, { label: 'Response Time', value: '< 2 hours', bar: 85 }].map((m, i) => (
            <div key={i} style={{ marginBottom: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)', fontSize: 'var(--font-sm)' }}><span>{m.label}</span><span style={{ fontWeight: 600 }}>{m.value}</span></div>
              <div style={{ width: '100%', height: 6, background: 'var(--border-light)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${m.bar}%`, background: 'var(--primary)', borderRadius: 'var(--radius-full)', transition: 'width 0.5s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
