'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Package, Truck, CheckCircle, Clock, XCircle, MapPin, Phone, CreditCard, User } from 'lucide-react';
import { getOrderById } from '@/data/orders';
import { formatPrice, formatDateTime, getStatusColor, getStatusBg } from '@/lib/utils';
import { useState } from 'react';

const statusSteps = [
  { key: 'pending', label: 'Order Placed', icon: Clock },
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: Package },
];

export default function SellerOrderDetailPage() {
  const params = useParams();
  const order = getOrderById(params.id as string);
  const [currentStatus, setCurrentStatus] = useState(order?.status || 'pending');

  if (!order) {
    return (
      <div>
        <Link href="/seller/orders" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}><ArrowLeft size={16} /> Back to Orders</Link>
        <div className="dashboard-main-header"><h1>Order Not Found</h1></div>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)', textAlign: 'center', border: '1px solid var(--border-light)' }}>
          <p style={{ color: 'var(--text-secondary)' }}>This order does not exist.</p>
        </div>
      </div>
    );
  }

  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' } as const;
  const isCancelled = currentStatus === 'cancelled';
  const currentStepIndex = statusSteps.findIndex(s => s.key === currentStatus);

  return (
    <div>
      <Link href="/seller/orders" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}><ArrowLeft size={16} /> Back to Orders</Link>

      <div className="dashboard-main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1>Order {order.orderNumber}</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Placed on {formatDateTime(order.createdAt)}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <span style={{ padding: '6px 16px', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-xs)', fontWeight: 700, color: getStatusColor(currentStatus), background: getStatusBg(currentStatus), textTransform: 'capitalize' }}>{currentStatus}</span>
        </div>
      </div>

      {/* Status Timeline */}
      {!isCancelled && (
        <div style={cardStyle}>
          <h3 style={{ marginBottom: 'var(--space-5)' }}>Order Progress</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 20, left: '10%', right: '10%', height: 3, background: 'var(--border-light)', zIndex: 0 }} />
            <div style={{ position: 'absolute', top: 20, left: '10%', height: 3, background: 'var(--success)', zIndex: 1, width: `${Math.max(0, currentStepIndex) * 26.67}%`, transition: 'width 0.3s' }} />
            {statusSteps.map((step, i) => {
              const Icon = step.icon;
              const isCompleted = i <= currentStepIndex;
              return (
                <div key={step.key} style={{ textAlign: 'center', zIndex: 2, flex: 1 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', margin: '0 auto var(--space-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: isCompleted ? 'var(--success)' : 'var(--border-light)', color: isCompleted ? 'var(--white)' : 'var(--text-muted)', transition: 'all 0.3s' }}>
                    <Icon size={18} />
                  </div>
                  <p style={{ fontSize: 'var(--font-xs)', fontWeight: isCompleted ? 700 : 400, color: isCompleted ? 'var(--text-primary)' : 'var(--text-muted)' }}>{step.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {isCancelled && (
        <div style={{ ...cardStyle, borderColor: 'var(--error)', background: 'var(--error-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <XCircle size={24} style={{ color: 'var(--error)' }} />
            <div>
              <h3 style={{ color: 'var(--error)' }}>Order Cancelled</h3>
              {order.notes && <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>{order.notes}</p>}
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
        <div>
          {/* Order Items */}
          <div style={cardStyle}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Order Items</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {order.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-4)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius)', alignItems: 'center' }}>
                  <div style={{ width: 64, height: 64, borderRadius: 'var(--radius)', background: 'var(--border-light)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>IMG</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{item.productName}</p>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 2 }}>Seller: {item.sellerName} · Qty: {item.quantity}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{formatPrice(item.total)}</p>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{formatPrice(item.price)} each</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border-light)', marginTop: 'var(--space-5)', paddingTop: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)', fontSize: 'var(--font-sm)' }}><span style={{ color: 'var(--text-secondary)' }}>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)', fontSize: 'var(--font-sm)' }}><span style={{ color: 'var(--text-secondary)' }}>Shipping</span><span>{formatPrice(order.shippingFee)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 'var(--font-base)', paddingTop: 'var(--space-2)', borderTop: '1px solid var(--border-light)' }}><span>Total</span><span style={{ color: 'var(--primary)' }}>{formatPrice(order.total)}</span></div>
            </div>
          </div>
        </div>

        <div>
          {/* Update Status */}
          <div style={cardStyle}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Update Status</h3>
            <select className="form-select" value={currentStatus} onChange={e => setCurrentStatus(e.target.value as typeof currentStatus)} style={{ marginBottom: 'var(--space-3)' }}>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <button style={{ width: '100%', padding: 'var(--space-3)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer' }}>Save Status</button>
          </div>

          {/* Customer Info */}
          <div style={cardStyle}>
            <h3 style={{ marginBottom: 'var(--space-4)' }}>Customer</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><User size={18} style={{ color: 'var(--white)' }} /></div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{order.customerName}</p>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{order.customerEmail}</p>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div style={cardStyle}>
            <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><MapPin size={18} /> Shipping Address</h3>
            <p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{order.shippingAddress.name}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>{order.shippingAddress.address}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{order.shippingAddress.area}, {order.shippingAddress.city}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Phone size={14} /> {order.shippingAddress.phone}</p>
          </div>

          {/* Payment Info */}
          <div style={cardStyle}>
            <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><CreditCard size={18} /> Payment</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)', fontSize: 'var(--font-sm)' }}><span style={{ color: 'var(--text-secondary)' }}>Method</span><span style={{ fontWeight: 600 }}>{order.paymentMethod}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-sm)' }}><span style={{ color: 'var(--text-secondary)' }}>Status</span><span style={{ fontWeight: 600, color: getStatusColor(order.paymentStatus), textTransform: 'capitalize' }}>{order.paymentStatus}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
