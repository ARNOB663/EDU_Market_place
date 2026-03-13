'use client';
import { Star, CheckCircle, Trash2, Flag } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { formatDate } from '@/lib/utils';
import { useState } from 'react';

const tabs = ['All Reviews', 'Flagged'];
const flaggedIds = ['rev3'];

export default function AdminReviewsPage() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const filtered = activeTab === 'Flagged' ? reviews.filter(r => flaggedIds.includes(r.id)) : reviews;
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Reviews Moderation</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Review and moderate customer reviews</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Reviews', value: reviews.length, color: 'var(--primary)' },
          { label: 'Average Rating', value: (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1), color: 'var(--accent-dark)' },
          { label: 'Flagged', value: flaggedIds.length, color: 'var(--error)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', fontWeight: activeTab === t ? 700 : 400, background: activeTab === t ? 'var(--primary)' : 'var(--white)', color: activeTab === t ? 'var(--white)' : 'var(--text-secondary)', cursor: 'pointer' }}>{t}{t === 'Flagged' ? ` (${flaggedIds.length})` : ''}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {filtered.map(r => (
          <div key={r.id} style={{ ...cardStyle, padding: 'var(--space-5)', borderLeft: flaggedIds.includes(r.id) ? '4px solid var(--error)' : undefined }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-sm)', color: 'var(--primary)' }}>{r.customerName.charAt(0)}</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <span style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{r.customerName}</span>
                    <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>· {formatDate(r.createdAt)}</span>
                    {flaggedIds.includes(r.id) && <span style={{ padding: '1px 8px', borderRadius: 'var(--radius-full)', fontSize: '10px', fontWeight: 700, color: 'var(--error)', background: 'var(--error-light)' }}>FLAGGED</span>}
                  </div>
                  <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>on <strong>{r.productName}</strong></p>
                  <div style={{ display: 'flex', gap: 2, marginTop: 4 }}>
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill={i < r.rating ? 'var(--accent)' : 'none'} stroke={i < r.rating ? 'var(--accent)' : 'var(--border)'} />)}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <button title="Approve" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--success)' }}><CheckCircle size={18} /></button>
                <button title="Flag" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--warning)' }}><Flag size={18} /></button>
                <button title="Remove" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--error)' }}><Trash2 size={18} /></button>
              </div>
            </div>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-3)', paddingLeft: 52, lineHeight: 1.6 }}>{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
