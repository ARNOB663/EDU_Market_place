import { Bell, Package, Star, Megaphone, Check } from 'lucide-react';

const notifications = [
  { id: 1, icon: <Package size={16} />, title: 'Order Update', message: 'Your order EDM-2025-003 is being processed by the seller.', time: '2 hours ago', read: false, color: 'var(--info)' },
  { id: 2, icon: <Star size={16} />, title: 'Review Reminder', message: 'You recently received your Leather Journal. Would you like to leave a review?', time: 'Yesterday', read: false, color: 'var(--accent-dark)' },
  { id: 3, icon: <Megaphone size={16} />, title: 'Promotion', message: '🎉 Free shipping on orders above ৳2,000! Limited time offer for EDU students.', time: '3 days ago', read: true, color: 'var(--primary)' },
  { id: 4, icon: <Package size={16} />, title: 'Order Delivered', message: 'Your order EDM-2025-001 has been delivered. Enjoy your products!', time: '1 week ago', read: true, color: 'var(--success)' },
];

export default function NotificationsPage() {
  return (
    <div>
      <div className="dashboard-main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h1>Notifications</h1><p>{notifications.filter(n => !n.read).length} unread notifications</p></div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}><Check size={14} /> Mark all read</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
        {notifications.map(n => (
          <div key={n.id} style={{ background: n.read ? 'var(--white)' : 'var(--primary-50)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', display: 'flex', gap: 'var(--space-4)', border: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background 0.2s' }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-full)', background: 'var(--white)', color: n.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: 'var(--shadow-xs)' }}>{n.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)' }}>
                <h4 style={{ fontSize: 'var(--font-sm)', fontWeight: n.read ? 500 : 700 }}>{n.title}</h4>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{n.time}</span>
              </div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{n.message}</p>
            </div>
            {!n.read && <div style={{ width: 8, height: 8, borderRadius: 'var(--radius-full)', background: 'var(--primary)', flexShrink: 0, marginTop: 'var(--space-2)' }} />}
          </div>
        ))}
      </div>
    </div>
  );
}
