import { Wallet, Calendar, ArrowUpRight, Download, Clock, CheckCircle } from 'lucide-react';

const transactions = [
  { id: 'TXN-001', order: 'EDM-2025-001', date: 'Dec 10, 2025', amount: 899, commission: 90, net: 809, status: 'paid' },
  { id: 'TXN-002', order: 'EDM-2025-003', date: 'Dec 22, 2025', amount: 1209, commission: 121, net: 1088, status: 'pending' },
  { id: 'TXN-003', order: 'EDM-2025-005', date: 'Dec 25, 2025', amount: 2500, commission: 250, net: 2250, status: 'pending' },
];

export default function EarningsPage() {
  return (
    <div>
      <div className="dashboard-main-header"><h1>Earnings</h1><p>Track your revenue and payouts</p></div>

      <div className="stat-grid" style={{ marginBottom: 'var(--space-8)' }}>
        {[
          { icon: <Wallet size={22} />, label: 'Total Earnings', value: '৳42,350', color: 'primary' },
          { icon: <CheckCircle size={22} />, label: 'Withdrawn', value: '৳35,000', color: 'success' },
          { icon: <Clock size={22} />, label: 'Pending', value: '৳4,147', color: 'warning' },
          { icon: <ArrowUpRight size={22} />, label: 'Commission Paid', value: '৳3,203', color: 'error' },
        ].map((s, i) => (
          <div key={i} className="stat-card"><div className="stat-card-header"><div className={`stat-card-icon ${s.color}`}>{s.icon}</div></div><div className="stat-card-value">{s.value}</div><div className="stat-card-label">{s.label}</div></div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
        <h2 style={{ fontSize: 'var(--font-lg)' }}>Transaction History</h2>
        <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}><Download size={14} /> Export CSV</button>
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-light)' }}>
              {['Transaction ID', 'Order', 'Date', 'Amount', 'Commission (10%)', 'Net Amount', 'Status'].map(h => (
                <th key={h} style={{ padding: 'var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.map(t => (
              <tr key={t.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{t.id}</td>
                <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--primary)' }}>{t.order}</td>
                <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{t.date}</td>
                <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)' }}>৳{t.amount.toLocaleString()}</td>
                <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--error)' }}>-৳{t.commission.toLocaleString()}</td>
                <td style={{ padding: 'var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 700, color: 'var(--success)' }}>৳{t.net.toLocaleString()}</td>
                <td style={{ padding: 'var(--space-4)' }}><span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '12px', fontWeight: 600, color: t.status === 'paid' ? 'var(--success)' : 'var(--warning)', background: t.status === 'paid' ? 'var(--success-light)' : 'var(--warning-light)', textTransform: 'capitalize' }}>{t.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
