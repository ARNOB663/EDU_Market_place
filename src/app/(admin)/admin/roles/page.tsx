'use client';
import { Shield, Edit2, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

interface Permission {
  key: string;
  label: string;
}

const permissions: Permission[] = [
  { key: 'manage_users', label: 'Manage Users' },
  { key: 'manage_sellers', label: 'Manage Sellers' },
  { key: 'manage_products', label: 'Manage Products' },
  { key: 'manage_orders', label: 'Manage Orders' },
  { key: 'manage_payments', label: 'Manage Payments' },
  { key: 'manage_commission', label: 'Commission Settings' },
  { key: 'manage_reports', label: 'Handle Reports' },
  { key: 'manage_reviews', label: 'Moderate Reviews' },
  { key: 'manage_homepage', label: 'Edit Homepage' },
  { key: 'send_notifications', label: 'Send Notifications' },
  { key: 'manage_settings', label: 'System Settings' },
  { key: 'manage_roles', label: 'Manage Roles' },
  { key: 'view_analytics', label: 'View Analytics' },
];

const roles = [
  { id: 'r1', name: 'Super Admin', description: 'Full access to all platform features', color: 'var(--error)', members: 1, permissions: permissions.map(p => p.key) },
  { id: 'r2', name: 'Moderator', description: 'Can manage products, reviews, and reports', color: 'var(--warning)', members: 2, permissions: ['manage_products', 'manage_reports', 'manage_reviews', 'view_analytics'] },
  { id: 'r3', name: 'Support', description: 'Can view orders and handle customer queries', color: 'var(--info)', members: 3, permissions: ['manage_orders', 'send_notifications', 'view_analytics'] },
];

export default function AdminRolesPage() {
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Roles & Permissions</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Define admin roles and manage access levels</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 'var(--space-6)' }}>
        {/* Roles List */}
        <div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {roles.map(r => (
              <button key={r.id} onClick={() => setSelectedRole(r)} style={{ ...cardStyle, padding: 'var(--space-4)', cursor: 'pointer', textAlign: 'left', border: selectedRole.id === r.id ? `2px solid ${r.color}` : '1px solid var(--border-light)', transition: 'border-color 0.2s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius)', background: `${r.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Shield size={20} style={{ color: r.color }} />
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{r.name}</p>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{r.members} member{r.members > 1 ? 's' : ''}</p>
                  </div>
                </div>
              </button>
            ))}
            <button style={{ padding: 'var(--space-4)', border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', background: 'none', cursor: 'pointer', fontSize: 'var(--font-sm)', color: 'var(--text-muted)', fontWeight: 600 }}>+ Add Role</button>
          </div>
        </div>

        {/* Permission Matrix */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
            <div>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <Shield size={20} style={{ color: selectedRole.color }} /> {selectedRole.name}
              </h3>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>{selectedRole.description}</p>
            </div>
            <button style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--white)', fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Edit2 size={14} /> Edit Role</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
            {permissions.map(p => {
              const has = selectedRole.permissions.includes(p.key);
              return (
                <div key={p.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3) var(--space-4)', background: has ? 'var(--success-light)' : 'var(--bg-secondary)', borderRadius: 'var(--radius)', transition: 'background 0.2s' }}>
                  <span style={{ fontSize: 'var(--font-sm)', fontWeight: has ? 600 : 400, color: has ? 'var(--text-primary)' : 'var(--text-muted)' }}>{p.label}</span>
                  {has ? <CheckCircle size={18} style={{ color: 'var(--success)' }} /> : <XCircle size={18} style={{ color: 'var(--text-muted)' }} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
