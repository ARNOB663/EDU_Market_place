'use client';
import { Search } from 'lucide-react';
import { orders } from '@/data/orders';
import { formatPrice, formatDate, getStatusColor, getStatusBg } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';

const tabs = ['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrdersPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = orders.filter(o => {
    if (activeTab !== 'All' && o.status !== activeTab.toLowerCase()) return false;
    if (search && !o.orderNumber.toLowerCase().includes(search.toLowerCase()) && !o.customerName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Orders Management</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>View and manage all orders across the platform</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Orders', value: orders.length, color: 'var(--primary)' },
          { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: 'var(--warning)' },
          { label: 'Shipped', value: orders.filter(o => o.status === 'shipped').length, color: 'var(--accent-dark)' },
          { label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, color: 'var(--success)' },
          { label: 'Revenue', value: formatPrice(orders.reduce((s, o) => s + o.total, 0)), color: 'var(--primary)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <p style={{ fontSize: 'var(--font-xl)', fontWeight: 800, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', fontWeight: activeTab === t ? 700 : 400, background: activeTab === t ? 'var(--primary)' : 'var(--white)', color: activeTab === t ? 'var(--white)' : 'var(--text-secondary)', cursor: 'pointer' }}>{t}</button>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search orders..." style={{ padding: 'var(--space-2) var(--space-4) var(--space-2) 36px', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', width: 240 }} />
        </div>
      </div>

      <div style={cardStyle}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Order #', 'Customer', 'Items', 'Date', 'Total', 'Payment', 'Status', 'Action'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(o => (
              <tr key={o.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{o.orderNumber}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{o.customerName}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{o.items.length} item{o.items.length > 1 ? 's' : ''}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{formatDate(o.createdAt)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(o.total)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(o.paymentStatus), background: getStatusBg(o.paymentStatus), textTransform: 'capitalize' }}>{o.paymentStatus}</span>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(o.status), background: getStatusBg(o.status), textTransform: 'capitalize' }}>{o.status}</span>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <Link href={`/seller/orders/${o.id}`} style={{ color: 'var(--primary)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>No orders found.</p>}
      </div>
    </div>
  );
}
