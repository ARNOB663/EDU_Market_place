'use client';
import { Search, Eye, Ban, CheckCircle, MoreVertical } from 'lucide-react';
import { products } from '@/data/products';
import { formatPrice, getStatusColor, getStatusBg } from '@/lib/utils';
import { useState } from 'react';

const tabs = ['All', 'Active', 'Flagged', 'Delisted'];
const productData = products.map(p => ({ ...p, adminStatus: 'active' as string }));

export default function AdminProductsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const categories = [...new Set(products.map(p => p.category))];

  const filtered = productData.filter(p => {
    if (activeTab !== 'All' && p.adminStatus !== activeTab.toLowerCase()) return false;
    if (categoryFilter && p.category !== categoryFilter) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.seller.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Products Management</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Review and moderate all products on the platform</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Products', value: products.length, color: 'var(--primary)' },
          { label: 'Active', value: products.length, color: 'var(--success)' },
          { label: 'Flagged', value: 0, color: 'var(--warning)' },
          { label: 'Delisted', value: 0, color: 'var(--error)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: s.color }}>{s.value}</p>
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
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} style={{ padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)' }}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ padding: 'var(--space-2) var(--space-4) var(--space-2) 36px', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', width: 220 }} />
          </div>
        </div>
      </div>

      <div style={cardStyle}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Product', 'Category', 'Seller', 'Price', 'Stock', 'Rating', 'Status', 'Actions'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 'var(--radius)', background: 'var(--bg-secondary)', flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
                  </div>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{p.category}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{p.seller.name}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(p.discountPrice || p.price)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{p.stock}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>⭐ {p.rating}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(p.adminStatus), background: getStatusBg(p.adminStatus), textTransform: 'capitalize' }}>{p.adminStatus}</span>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <button title="View" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--primary)' }}><Eye size={16} /></button>
                    <button title="Approve" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--success)' }}><CheckCircle size={16} /></button>
                    <button title="Delist" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--error)' }}><Ban size={16} /></button>
                    <button title="More" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
