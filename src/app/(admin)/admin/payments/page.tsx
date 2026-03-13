'use client';
import { DollarSign, ArrowDownToLine, ArrowUpFromLine, Clock } from 'lucide-react';
import { formatPrice, formatDate, getStatusColor, getStatusBg } from '@/lib/utils';
import { sellers } from '@/data/sellers';

const transactions = [
  { id: 't1', type: 'order', orderNum: 'EDM-2025-001', seller: 'Crafty Corner', amount: 2108, commission: 211, net: 1897, status: 'completed', date: '2025-12-14' },
  { id: 't2', type: 'order', orderNum: 'EDM-2025-002', seller: 'Campus Threads', amount: 1579, commission: 158, net: 1421, status: 'completed', date: '2025-12-20' },
  { id: 't3', type: 'payout', orderNum: 'PAY-001', seller: 'Crafty Corner', amount: 5200, commission: 0, net: 5200, status: 'paid', date: '2025-12-25' },
  { id: 't4', type: 'order', orderNum: 'EDM-2025-004', seller: 'Crafty Corner', amount: 1450, commission: 145, net: 1305, status: 'completed', date: '2025-12-21' },
  { id: 't5', type: 'payout', orderNum: 'PAY-002', seller: 'Campus Threads', amount: 3800, commission: 0, net: 3800, status: 'pending', date: '2025-12-28' },
  { id: 't6', type: 'order', orderNum: 'EDM-2025-005', seller: 'Campus Threads', amount: 1859, commission: 186, net: 1673, status: 'refunded', date: '2025-12-20' },
];

const payoutSummary = sellers.map(s => ({
  name: s.name,
  totalEarned: Math.floor(Math.random() * 30000) + 5000,
  totalPaid: Math.floor(Math.random() * 20000) + 2000,
  pending: Math.floor(Math.random() * 10000) + 1000,
}));

export default function AdminPaymentsPage() {
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Payments Management</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Track transactions, payouts, and revenue</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Revenue', value: '৳3,24,500', icon: DollarSign, color: 'var(--success)', bg: 'var(--success-light)' },
          { label: 'Commission Earned', value: '৳32,450', icon: ArrowUpFromLine, color: 'var(--primary)', bg: 'var(--primary-50)' },
          { label: 'Paid to Sellers', value: '৳2,42,000', icon: ArrowDownToLine, color: 'var(--info)', bg: 'var(--info-light)' },
          { label: 'Pending Payouts', value: '৳50,050', icon: Clock, color: 'var(--warning)', bg: 'var(--warning-light)' },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', border: '1px solid var(--border-light)' }}>
              <div style={{ width: 44, height: 44, borderRadius: 'var(--radius)', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-3)' }}><Icon size={22} style={{ color: s.color }} /></div>
              <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: 'var(--text-primary)' }}>{s.value}</p>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 2 }}>{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Transactions */}
      <div style={{ ...cardStyle, overflow: 'hidden', padding: 0 }}>
        <div style={{ padding: 'var(--space-5) var(--space-6) var(--space-3)' }}><h3>Recent Transactions</h3></div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Reference', 'Type', 'Seller', 'Amount', 'Commission', 'Net', 'Status', 'Date'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)', fontFamily: 'monospace' }}>{t.orderNum}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 600, background: t.type === 'order' ? 'var(--info-light)' : 'var(--accent-50)', color: t.type === 'order' ? 'var(--info)' : 'var(--accent-dark)', textTransform: 'capitalize' }}>{t.type}</span>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{t.seller}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(t.amount)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: t.commission > 0 ? 'var(--success)' : 'var(--text-muted)' }}>{t.commission > 0 ? formatPrice(t.commission) : '—'}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(t.net)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(t.status), background: getStatusBg(t.status), textTransform: 'capitalize' }}>{t.status}</span>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{formatDate(t.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Seller Payouts */}
      <div style={{ ...cardStyle, overflow: 'hidden', padding: 0 }}>
        <div style={{ padding: 'var(--space-5) var(--space-6) var(--space-3)' }}><h3>Seller Payout Summary</h3></div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Seller', 'Total Earned', 'Total Paid', 'Pending', 'Action'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {payoutSummary.map(s => (
              <tr key={s.name} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{s.name}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{formatPrice(s.totalEarned)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--success)' }}>{formatPrice(s.totalPaid)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--warning)' }}>{formatPrice(s.pending)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <button style={{ padding: '4px 16px', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Pay Now</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
