'use client';
import { Search, CheckCircle, XCircle, Eye, MoreVertical } from 'lucide-react';
import { sellers } from '@/data/sellers';
import { products } from '@/data/products';
import { formatPrice, getStatusColor, getStatusBg } from '@/lib/utils';
import { useState } from 'react';

const sellerData = sellers.map((s, i) => ({
  ...s,
  owner: ['Nusrat Jahan', 'Arif Hossain', 'Tanha Akter', 'Rafiqul Islam', 'Kamal Ahmed'][i % 5],
  productCount: products.filter(p => p.seller.id === s.id).length,
  revenue: Math.floor(Math.random() * 50000) + 10000,
  status: s.verified ? 'active' : 'pending',
}));

const pendingApplications = [
  { id: 'sa1', storeName: 'Art & Soul', owner: 'Priya Das', email: 'priya@student.edu.bd', department: 'Fine Arts', appliedDate: '2026-03-10', studentId: 'EDU-2023-FA-012' },
  { id: 'sa2', storeName: 'Fresh Bites', owner: 'Sakib Rahman', email: 'sakib@student.edu.bd', department: 'Business', appliedDate: '2026-03-12', studentId: 'EDU-2024-BBA-045' },
];

const tabs = ['Active Sellers', 'Pending Applications'];

export default function AdminSellersPage() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [search, setSearch] = useState('');
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Sellers Management</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Manage sellers and review applications</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Sellers', value: sellers.length, color: 'var(--primary)' },
          { label: 'Verified', value: sellers.filter(s => s.verified).length, color: 'var(--success)' },
          { label: 'Pending Applications', value: pendingApplications.length, color: 'var(--warning)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', fontWeight: activeTab === t ? 700 : 400, background: activeTab === t ? 'var(--primary)' : 'var(--white)', color: activeTab === t ? 'var(--white)' : 'var(--text-secondary)', cursor: 'pointer' }}>{t}{t === 'Pending Applications' ? ` (${pendingApplications.length})` : ''}</button>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search sellers..." style={{ padding: 'var(--space-2) var(--space-4) var(--space-2) 36px', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', width: 240 }} />
        </div>
      </div>

      {activeTab === 'Active Sellers' ? (
        <div style={cardStyle}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Store', 'Owner', 'Products', 'Revenue', 'Rating', 'Status', 'Actions'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
            <tbody>
              {sellerData.filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase())).map(s => (
                <tr key={s.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 'var(--radius)', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-sm)', color: 'var(--primary)' }}>{s.name.charAt(0)}</div>
                      <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{s.owner}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{s.productCount}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(s.revenue)}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>⭐ {s.rating}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                    <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(s.status), background: getStatusBg(s.status), textTransform: 'capitalize' }}>{s.verified ? 'Verified' : 'Unverified'}</span>
                  </td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                      <button title="View" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--primary)' }}><Eye size={16} /></button>
                      <button title="More" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={cardStyle}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Store Name', 'Owner', 'Email', 'Department', 'Student ID', 'Applied', 'Actions'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
            <tbody>
              {pendingApplications.map(a => (
                <tr key={a.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{a.storeName}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{a.owner}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{a.email}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{a.department}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontFamily: 'monospace' }}>{a.studentId}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{a.appliedDate}</td>
                  <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                      <button title="Approve" style={{ padding: '4px 12px', border: 'none', borderRadius: 'var(--radius)', background: 'var(--success)', color: 'var(--white)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}><CheckCircle size={14} /> Approve</button>
                      <button title="Reject" style={{ padding: '4px 12px', border: 'none', borderRadius: 'var(--radius)', background: 'var(--error)', color: 'var(--white)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}><XCircle size={14} /> Reject</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pendingApplications.length === 0 && <p style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>No pending applications.</p>}
        </div>
      )}
    </div>
  );
}
