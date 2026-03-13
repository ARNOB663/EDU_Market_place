import Link from 'next/link';
import { orders } from '@/data/orders';
import { formatPrice, formatDate } from '@/lib/utils';

export default function SellerOrdersPage() {
  const sellerOrders = orders.filter(o => o.items.some(i => i.sellerName === 'Rafiq\'s Fashion'));
  const statusColors: Record<string, {c: string; bg: string}> = { pending: {c:'var(--warning)',bg:'var(--warning-light)'}, confirmed: {c:'var(--info)',bg:'var(--info-light)'}, shipped: {c:'var(--accent-dark)',bg:'var(--accent-50)'}, delivered: {c:'var(--success)',bg:'var(--success-light)'}, cancelled: {c:'var(--error)',bg:'var(--error-light)'} };

  return (
    <div>
      <div className="dashboard-main-header"><h1>Orders</h1><p>Manage incoming orders from customers</p></div>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Order #', 'Customer', 'Date', 'Total', 'Payment', 'Status', 'Action'].map(h => <th key={h} style={{ padding: 'var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {sellerOrders.map(o => {
              const sc = statusColors[o.status] || {c:'var(--text-muted)',bg:'var(--border-light)'};
              return (
                <tr key={o.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: 'var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{o.orderNumber}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)' }}>{o.shippingAddress.name}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{formatDate(o.createdAt)}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(o.total)}</td>
                  <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{o.paymentMethod}</td>
                  <td style={{ padding: 'var(--space-4)' }}>
                    <select defaultValue={o.status} style={{ padding: '4px 8px', borderRadius: 'var(--radius)', border: `1px solid ${sc.c}`, fontSize: '12px', fontWeight: 600, color: sc.c, background: sc.bg, cursor: 'pointer' }}>
                      <option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="shipped">Shipped</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td style={{ padding: 'var(--space-4)' }}><Link href={`/seller/orders/${o.id}`} style={{ color: 'var(--primary)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>View</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
