'use client';
import { Bell, Send, Users, Store, Globe, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const notifications = [
  { id: 'n1', title: 'New seller application received', message: 'Art & Soul has submitted a seller application.', type: 'seller', date: '2026-03-13', read: false },
  { id: 'n2', title: 'Order dispute opened', message: 'Customer Arif Hossain has opened a dispute for order EDM-2025-005.', type: 'dispute', date: '2026-03-12', read: false },
  { id: 'n3', title: 'Product flagged for review', message: 'Wireless Earbuds Pro has been reported as counterfeit by 2 users.', type: 'product', date: '2026-03-11', read: true },
  { id: 'n4', title: 'Payment payout completed', message: 'Payout of ৳5,200 to Crafty Corner has been processed.', type: 'payment', date: '2026-03-10', read: true },
  { id: 'n5', title: 'System backup completed', message: 'Daily backup completed successfully at 3:00 AM.', type: 'system', date: '2026-03-10', read: true },
];

export default function AdminNotificationsPage() {
  const [audience, setAudience] = useState('all');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' } as const;
  const typeIcons: Record<string, React.ReactNode> = { seller: <Store size={18} />, dispute: <Bell size={18} />, product: <Bell size={18} />, payment: <CheckCircle size={18} />, system: <Globe size={18} /> };
  const typeColors: Record<string, string> = { seller: 'var(--accent-50)', dispute: 'var(--error-light)', product: 'var(--warning-light)', payment: 'var(--success-light)', system: 'var(--info-light)' };

  return (
    <div>
      <div className="dashboard-main-header"><h1>Notifications</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>System notifications and send announcements</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* Send Notification */}
        <div style={cardStyle}>
          <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Send size={18} /> Send Notification</h3>
          <div className="form-group">
            <label className="form-label">Audience</label>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              {[
                { value: 'all', label: 'All Users', icon: <Globe size={14} /> },
                { value: 'customers', label: 'Customers', icon: <Users size={14} /> },
                { value: 'sellers', label: 'Sellers', icon: <Store size={14} /> },
              ].map(a => (
                <button key={a.value} onClick={() => setAudience(a.value)} style={{ flex: 1, padding: 'var(--space-3)', borderRadius: 'var(--radius)', border: audience === a.value ? '2px solid var(--primary)' : '1px solid var(--border-light)', background: audience === a.value ? 'var(--primary-50)' : 'var(--white)', fontSize: 'var(--font-sm)', fontWeight: audience === a.value ? 700 : 400, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)', color: audience === a.value ? 'var(--primary)' : 'var(--text-secondary)' }}>
                  {a.icon} {a.label}
                </button>
              ))}
            </div>
          </div>
          <div className="form-group"><label className="form-label">Title *</label><input className="form-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="Notification title" /></div>
          <div className="form-group"><label className="form-label">Message *</label><textarea className="form-textarea" value={message} onChange={e => setMessage(e.target.value)} placeholder="Write your notification message..." style={{ minHeight: 100 }} /></div>
          <button style={{ padding: 'var(--space-3) var(--space-5)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Send size={16} /> Send Notification</button>
        </div>

        {/* Recent Notifications */}
        <div>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Recent System Notifications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {notifications.map(n => (
              <div key={n.id} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: n.read ? '1px solid var(--border-light)' : '2px solid var(--primary)', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 'var(--radius)', background: typeColors[n.type] || 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{typeIcons[n.type]}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <p style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{n.title}</p>
                      {!n.read && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0 }} />}
                    </div>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', marginTop: 2, lineHeight: 1.5 }}>{n.message}</p>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: 'var(--space-2)' }}>{n.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
