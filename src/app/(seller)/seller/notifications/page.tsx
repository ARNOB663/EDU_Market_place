import { Package, DollarSign, Bell, Star, Check } from 'lucide-react';

const notifications = [
  { id: 1, icon: <Package size={16} />, title: 'New Order', message: 'You received a new order EDM-2025-003 from Tanha Akter for Custom T-Shirt.', time: '2 hours ago', read: false, color: 'var(--primary)' },
  { id: 2, icon: <Star size={16} />, title: 'New Review', message: 'Tanha Akter left a 5-star review on Custom T-Shirt: "Amazing quality!"', time: '5 hours ago', read: false, color: 'var(--accent-dark)' },
  { id: 3, icon: <DollarSign size={16} />, title: 'Payout Processed', message: 'Your payout of ৳5,000 has been sent to your bKash account.', time: '1 day ago', read: true, color: 'var(--success)' },
  { id: 4, icon: <Bell size={16} />, title: 'Low Stock Alert', message: 'Your product "Casual Polo Shirt" is running low on stock (3 remaining).', time: '2 days ago', read: true, color: 'var(--warning)' },
];

export default function SellerNotificationsPage() {
  return (
    <div>
      <div className="dashboard-main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h1>Notifications</h1><p>{notifications.filter(n => !n.read).length} unread notifications</p></div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}><Check size={14} /> Mark all read</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {notifications.map(n => (
          <div key={n.id} style={{ background: n.read ? 'var(--white)' : 'var(--primary-50)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', display: 'flex', gap: 'var(--space-4)', border: '1px solid var(--border-light)', cursor: 'pointer' }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-full)', background: 'var(--white)', color: n.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: 'var(--shadow-xs)' }}>{n.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)' }}><h4 style={{ fontSize: 'var(--font-sm)', fontWeight: n.read ? 500 : 700 }}>{n.title}</h4><span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{n.time}</span></div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{n.message}</p>
            </div>
            {!n.read && <div style={{ width: 8, height: 8, borderRadius: 'var(--radius-full)', background: 'var(--primary)', flexShrink: 0, marginTop: 'var(--space-2)' }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
