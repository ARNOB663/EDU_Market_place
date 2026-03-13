import Link from 'next/link';
import { getOrderById } from '@/data/orders';
import { formatPrice, formatDate } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = getOrderById(id);
  if (!order) return <div style={{ padding: 'var(--space-8)', textAlign: 'center' }}><h2>Order not found</h2></div>;
  const statusColors: Record<string, {color: string; bg: string}> = { pending: { color: 'var(--warning)', bg: 'var(--warning-light)' }, confirmed: { color: 'var(--info)', bg: 'var(--info-light)' }, shipped: { color: 'var(--accent-dark)', bg: 'var(--accent-50)' }, delivered: { color: 'var(--success)', bg: 'var(--success-light)' }, cancelled: { color: 'var(--error)', bg: 'var(--error-light)' } };
  const sc = statusColors[order.status] || { color: 'var(--text-muted)', bg: 'var(--border-light)' };

  return (
    <div>
      <Link href="/dashboard/orders" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}><ArrowLeft size={16} /> Back to Orders</Link>
      <div className="dashboard-main-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <h1>Order {order.orderNumber}</h1>
          <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '12px', fontWeight: 600, color: sc.color, background: sc.bg, textTransform: 'capitalize' }}>{order.status}</span>
        </div>
        <p>Placed on {formatDate(order.createdAt)}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        <div>
          {/* Items */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Items Ordered</h3>
            {order.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-3) 0', borderBottom: i < order.items.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                <div style={{ width: 56, height: 56, borderRadius: 'var(--radius)', background: 'var(--bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary)', opacity: 0.3 }}>{item.productName.charAt(0)}</div>
                <div style={{ flex: 1 }}><p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{item.productName}</p><p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Seller: {item.sellerName} · Qty: {item.quantity}</p></div>
                <p style={{ fontWeight: 600 }}>{formatPrice(item.total)}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          {/* Summary */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Order Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}><span>Shipping</span><span>{formatPrice(order.shippingFee)}</span></div>
            <div style={{ borderTop: '1px solid var(--border)', marginTop: 'var(--space-3)', paddingTop: 'var(--space-3)', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 'var(--font-lg)' }}><span>Total</span><span>{formatPrice(order.total)}</span></div>
          </div>
          {/* Shipping */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Shipping Address</h3>
            <p style={{ fontSize: 'var(--font-sm)', fontWeight: 600 }}>{order.shippingAddress.name}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.shippingAddress.address}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.shippingAddress.area}, {order.shippingAddress.city}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.shippingAddress.phone}</p>
          </div>
          {/* Payment */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Payment</h3>
            <p style={{ fontSize: 'var(--font-sm)' }}><strong>Method:</strong> {order.paymentMethod}</p>
            <p style={{ fontSize: 'var(--font-sm)' }}><strong>Status:</strong> <span style={{ textTransform: 'capitalize', color: order.paymentStatus === 'paid' ? 'var(--success)' : 'var(--warning)', fontWeight: 600 }}>{order.paymentStatus}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
