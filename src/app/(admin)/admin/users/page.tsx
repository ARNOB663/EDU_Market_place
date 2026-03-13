'use client';
import { Search, MoreVertical, Shield, Ban, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { formatDate, getStatusColor, getStatusBg } from '@/lib/utils';

const mockUsers = [
  { id: 'u1', name: 'Tanha Akter', email: 'tanha@student.edu.bd', role: 'Customer', joined: '2025-09-15', status: 'active', orders: 5 },
  { id: 'u2', name: 'Rafiqul Islam', email: 'rafiq@student.edu.bd', role: 'Customer', joined: '2025-10-02', status: 'active', orders: 3 },
  { id: 'u3', name: 'Nusrat Jahan', email: 'nusrat@gmail.com', role: 'Customer', joined: '2025-11-10', status: 'active', orders: 2 },
  { id: 'u4', name: 'Arif Hossain', email: 'arif@student.edu.bd', role: 'Customer', joined: '2025-08-20', status: 'suspended', orders: 1 },
  { id: 'u5', name: 'Mehedi Hasan', email: 'mehedi@edu.bd', role: 'Seller', joined: '2025-07-05', status: 'active', orders: 0 },
  { id: 'u6', name: 'Fatima Begum', email: 'fatima@student.edu.bd', role: 'Customer', joined: '2025-12-01', status: 'active', orders: 7 },
  { id: 'u7', name: 'Kamal Ahmed', email: 'kamal@edu.bd', role: 'Admin', joined: '2025-06-01', status: 'active', orders: 0 },
  { id: 'u8', name: 'Rima Sultana', email: 'rima@student.edu.bd', role: 'Customer', joined: '2025-11-25', status: 'banned', orders: 0 },
];

const tabs = ['All', 'Active', 'Suspended', 'Banned'];

export default function AdminUsersPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = mockUsers.filter(u => {
    if (activeTab !== 'All' && u.status !== activeTab.toLowerCase()) return false;
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Users Management</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Manage all registered users on the platform</p></div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Users', value: mockUsers.length, color: 'var(--primary)' },
          { label: 'Active', value: mockUsers.filter(u => u.status === 'active').length, color: 'var(--success)' },
          { label: 'Suspended', value: mockUsers.filter(u => u.status === 'suspended').length, color: 'var(--warning)' },
          { label: 'Banned', value: mockUsers.filter(u => u.status === 'banned').length, color: 'var(--error)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', fontWeight: activeTab === t ? 700 : 400, background: activeTab === t ? 'var(--primary)' : 'var(--white)', color: activeTab === t ? 'var(--white)' : 'var(--text-secondary)', cursor: 'pointer' }}>{t}</button>
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." style={{ padding: 'var(--space-2) var(--space-4) var(--space-2) 36px', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', width: 240 }} />
        </div>
      </div>

      {/* Table */}
      <div style={cardStyle}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Name', 'Email', 'Role', 'Joined', 'Orders', 'Status', 'Actions'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-sm)', color: 'var(--primary)' }}>{u.name.charAt(0)}</div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{u.email}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 600, background: u.role === 'Admin' ? 'var(--error-light)' : u.role === 'Seller' ? 'var(--accent-50)' : 'var(--info-light)', color: u.role === 'Admin' ? 'var(--error)' : u.role === 'Seller' ? 'var(--accent-dark)' : 'var(--info)' }}>{u.role}</span>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{formatDate(u.joined)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{u.orders}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(u.status), background: getStatusBg(u.status), textTransform: 'capitalize' }}>{u.status}</span>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {u.status !== 'active' && <button title="Activate" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--success)' }}><CheckCircle size={16} /></button>}
                    {u.status !== 'suspended' && u.role !== 'Admin' && <button title="Suspend" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--warning)' }}><Shield size={16} /></button>}
                    {u.status !== 'banned' && u.role !== 'Admin' && <button title="Ban" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--error)' }}><Ban size={16} /></button>}
                    <button title="More" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>No users found.</p>}
      </div>
    </div>
  );
}
