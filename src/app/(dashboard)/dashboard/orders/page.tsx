import Link from 'next/link';
import { orders } from '@/data/orders';
import { formatPrice, formatDate } from '@/lib/utils';

export default function OrdersPage() {
  const customerOrders = orders.filter(o => o.customerId === 'u1');
  const statusColors: Record<string, {color: string; bg: string}> = {
    pending: { color: 'var(--warning)', bg: 'var(--warning-light)' }, confirmed: { color: 'var(--info)', bg: 'var(--info-light)' }, shipped: { color: 'var(--accent-dark)', bg: 'var(--accent-50)' }, delivered: { color: 'var(--success)', bg: 'var(--success-light)' }, cancelled: { color: 'var(--error)', bg: 'var(--error-light)' },
  };

  return (
    <div>
      <div className="dashboard-main-header"><h1>My Orders</h1><p>Track and manage your orders</p></div>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-light)' }}>
              {['Order #', 'Date', 'Items', 'Total', 'Payment', 'Status', ''].map(h => (
                <th key={h} style={{ padding: 'var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {customerOrders.map(order => {
              const sc = statusColors[order.status] || { color: 'var(--text-muted)', bg: 'var(--border-light)' };
              return (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: 'var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{order.orderNumber}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{formatDate(order.createdAt)}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.items.length}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(order.total)}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.paymentMethod}</td>
                  <td style={{ padding: 'var(--space-4)' }}><span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '12px', fontWeight: 600, color: sc.color, background: sc.bg, textTransform: 'capitalize' }}>{order.status}</span></td>
                  <td style={{ padding: 'var(--space-4)' }}><Link href={`/dashboard/orders/${order.id}`} style={{ color: 'var(--primary)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>View</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
