'use client';
import Link from 'next/link';
import { Package, ShoppingBag, DollarSign, Star, TrendingUp, Eye, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function SellerDashboardPage() {
  return (
    <div>
      <div className="dashboard-main-header"><h1>Seller Dashboard</h1><p>Welcome back, Rafiqul Islam! Here&apos;s how your store is doing.</p></div>

      {/* Stats */}
      <div className="stat-grid" style={{ marginBottom: 'var(--space-8)' }}>
        {[
          { icon: <Package size={22} />, label: 'Total Products', value: '8', change: '+2 this month', up: true, color: 'primary' },
          { icon: <ShoppingBag size={22} />, label: 'Total Orders', value: '47', change: '+12 this month', up: true, color: 'success' },
          { icon: <DollarSign size={22} />, label: 'Revenue', value: '৳42,350', change: '+18% vs last month', up: true, color: 'warning' },
          { icon: <Star size={22} />, label: 'Avg Rating', value: '4.7', change: '+0.2 this month', up: true, color: 'accent' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-header"><div className={`stat-card-icon ${s.color}`}>{s.icon}</div></div>
            <div className="stat-card-value">{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginTop: 'var(--space-2)', fontSize: 'var(--font-xs)', color: s.up ? 'var(--success)' : 'var(--error)' }}>
              {s.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {s.change}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h2 style={{ fontSize: 'var(--font-lg)' }}>Recent Orders</h2>
          <Link href="/seller/orders" style={{ color: 'var(--primary)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>View All</Link>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
              {['Order #', 'Customer', 'Product', 'Total', 'Status'].map(h => (
                <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { id: 'EDM-2025-003', customer: 'Tanha Akter', product: 'Custom T-Shirt', total: '৳1,209', status: 'Pending', sColor: 'var(--warning)', sBg: 'var(--warning-light)' },
              { id: 'EDM-2025-005', customer: 'Hasan Mahmud', product: 'Hoodie Premium', total: '৳2,500', status: 'Confirmed', sColor: 'var(--info)', sBg: 'var(--info-light)' },
              { id: 'EDM-2025-001', customer: 'Tanha Akter', product: 'Casual Polo Shirt', total: '৳899', status: 'Delivered', sColor: 'var(--success)', sBg: 'var(--success-light)' },
            ].map((o, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{o.id}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{o.customer}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{o.product}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{o.total}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}><span style={{ padding: '4px 10px', borderRadius: 'var(--radius-full)', fontSize: '12px', fontWeight: 600, color: o.sColor, background: o.sBg }}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: 'var(--font-base)', marginBottom: 'var(--space-4)' }}>Top Products</h3>
          {['Custom T-Shirt', 'Hoodie Premium', 'Casual Polo Shirt'].map((p, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-3) 0', borderBottom: i < 2 ? '1px solid var(--border-light)' : 'none', fontSize: 'var(--font-sm)' }}>
              <span>{p}</span><span style={{ fontWeight: 600 }}>{[24, 18, 12][i]} sold</span>
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: 'var(--font-base)', marginBottom: 'var(--space-4)' }}>Recent Reviews</h3>
          {[{ name: 'Tanha', rating: 5, text: 'Great T-shirt quality!' }, { name: 'Kamal', rating: 4, text: 'Nice hoodie, fast delivery.' }].map((r, i) => (
            <div key={i} style={{ padding: 'var(--space-3) 0', borderBottom: i < 1 ? '1px solid var(--border-light)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}>
                <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{r.name}</span>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--accent-dark)' }}>{'★'.repeat(r.rating)}</span>
              </div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
