'use client';
import { Percent, Save, Info } from 'lucide-react';
import { categories } from '@/data/categories';
import { useState } from 'react';

export default function AdminCommissionPage() {
  const [globalRate, setGlobalRate] = useState(10);
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' } as const;

  const commissionHistory = [
    { date: '2025-12-25', change: 'Global rate changed from 8% to 10%', admin: 'Kamal Ahmed' },
    { date: '2025-11-15', change: 'Food category override set to 8%', admin: 'Kamal Ahmed' },
    { date: '2025-10-01', change: 'Platform launch — initial rate set to 8%', admin: 'System' },
  ];

  return (
    <div>
      <div className="dashboard-main-header"><h1>Commission Settings</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Configure platform commission rates</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
        {/* Global Rate */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
            <div style={{ width: 44, height: 44, borderRadius: 'var(--radius)', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Percent size={22} style={{ color: 'var(--primary)' }} /></div>
            <div>
              <h3>Global Commission Rate</h3>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Applied to all categories unless overridden</p>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Commission Rate (%)</label>
            <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
              <input className="form-input" type="number" value={globalRate} onChange={e => setGlobalRate(Number(e.target.value))} min={0} max={50} style={{ width: 120, fontSize: 'var(--font-xl)', fontWeight: 800, textAlign: 'center' }} />
              <span style={{ fontSize: 'var(--font-xl)', fontWeight: 800, color: 'var(--text-muted)' }}>%</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', padding: 'var(--space-3)', background: 'var(--info-light)', borderRadius: 'var(--radius)', marginTop: 'var(--space-3)' }}>
            <Info size={16} style={{ color: 'var(--info)', flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--info)' }}>This rate will be deducted from each order&apos;s total before paying the seller.</p>
          </div>
          <button style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3) var(--space-5)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Save size={16} /> Save Changes</button>
        </div>

        {/* Category Overrides */}
        <div style={cardStyle}>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>Category Overrides</h3>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>Set custom commission rates for specific categories. Leave empty to use the global rate.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {categories.map(c => (
              <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius)' }}>
                <span style={{ fontSize: '20px' }}>{c.icon}</span>
                <span style={{ flex: 1, fontSize: 'var(--font-sm)', fontWeight: 600 }}>{c.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <input type="number" value={overrides[c.id] ?? ''} onChange={e => setOverrides({ ...overrides, [c.id]: Number(e.target.value) })} placeholder={`${globalRate}`} style={{ width: 60, padding: '4px 8px', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', textAlign: 'center' }} min={0} max={50} />
                  <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>%</span>
                </div>
              </div>
            ))}
          </div>
          <button style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3) var(--space-5)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Save size={16} /> Save Overrides</button>
        </div>
      </div>

      {/* History */}
      <div style={{ ...cardStyle, overflow: 'hidden', padding: 0 }}>
        <div style={{ padding: 'var(--space-5) var(--space-6) var(--space-3)' }}><h3>Commission History</h3></div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead><tr style={{ borderBottom: '2px solid var(--border-light)' }}>{['Date', 'Change', 'Changed By'].map(h => <th key={h} style={{ padding: 'var(--space-3) var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
          <tbody>
            {commissionHistory.map((h, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{h.date}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}>{h.change}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{h.admin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
