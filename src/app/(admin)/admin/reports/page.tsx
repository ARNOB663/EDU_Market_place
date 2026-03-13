'use client';
import { AlertTriangle, Eye, CheckCircle, XCircle, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { getStatusColor, getStatusBg } from '@/lib/utils';

const reports = [
  { id: 'r1', type: 'product', target: 'Wireless Earbuds Pro', reporter: 'Nusrat Jahan', reason: 'Counterfeit product — not genuine as described', status: 'open', date: '2026-03-10', priority: 'high' },
  { id: 'r2', type: 'seller', target: 'TechHub EDU', reporter: 'Arif Hossain', reason: 'Seller delivered wrong item and refuses to respond', status: 'open', date: '2026-03-09', priority: 'high' },
  { id: 'r3', type: 'review', target: 'Review on Leather Journal', reporter: 'Crafty Corner (Seller)', reason: 'Fake review with profanity', status: 'investigating', date: '2026-03-08', priority: 'medium' },
  { id: 'r4', type: 'product', target: 'USB-C Hub 7-in-1', reporter: 'Fatima Begum', reason: 'Misleading images — product looks different', status: 'resolved', date: '2026-03-05', priority: 'low' },
  { id: 'r5', type: 'user', target: 'Rima Sultana', reporter: 'System (auto)', reason: 'Multiple chargebacks and suspicious activity', status: 'open', date: '2026-03-11', priority: 'high' },
];

const tabs = ['All', 'Open', 'Investigating', 'Resolved'];
const priorityColors: Record<string, { c: string; bg: string }> = {
  high: { c: 'var(--error)', bg: 'var(--error-light)' },
  medium: { c: 'var(--warning)', bg: 'var(--warning-light)' },
  low: { c: 'var(--info)', bg: 'var(--info-light)' },
};
const typeColors: Record<string, { c: string; bg: string }> = {
  product: { c: 'var(--primary)', bg: 'var(--primary-50)' },
  seller: { c: 'var(--accent-dark)', bg: 'var(--accent-50)' },
  review: { c: 'var(--info)', bg: 'var(--info-light)' },
  user: { c: 'var(--error)', bg: 'var(--error-light)' },
};

export default function AdminReportsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const filtered = reports.filter(r => activeTab === 'All' || r.status === activeTab.toLowerCase());
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Reports & Disputes</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Handle reported content and customer disputes</p></div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Reports', value: reports.length, color: 'var(--primary)' },
          { label: 'Open', value: reports.filter(r => r.status === 'open').length, color: 'var(--error)' },
          { label: 'Investigating', value: reports.filter(r => r.status === 'investigating').length, color: 'var(--warning)' },
          { label: 'Resolved', value: reports.filter(r => r.status === 'resolved').length, color: 'var(--success)' },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <p style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: s.color }}>{s.value}</p>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', fontWeight: activeTab === t ? 700 : 400, background: activeTab === t ? 'var(--primary)' : 'var(--white)', color: activeTab === t ? 'var(--white)' : 'var(--text-secondary)', cursor: 'pointer' }}>{t}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {filtered.map(r => {
          const tc = typeColors[r.type] || typeColors.product;
          const pc = priorityColors[r.priority] || priorityColors.low;
          return (
            <div key={r.id} style={{ ...cardStyle, padding: 'var(--space-5)', overflow: 'visible' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 'var(--radius)', background: pc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <AlertTriangle size={20} style={{ color: pc.c }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 'var(--font-base)', fontWeight: 700 }}>{r.target}</h3>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Reported by: {r.reporter} · {r.date}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <span style={{ padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 600, color: tc.c, background: tc.bg, textTransform: 'capitalize' }}>{r.type}</span>
                  <span style={{ padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 600, color: pc.c, background: pc.bg, textTransform: 'capitalize' }}>{r.priority}</span>
                  <span style={{ padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 700, color: getStatusColor(r.status === 'open' ? 'pending' : r.status === 'investigating' ? 'shipped' : 'delivered'), background: getStatusBg(r.status === 'open' ? 'pending' : r.status === 'investigating' ? 'shipped' : 'delivered'), textTransform: 'capitalize' }}>{r.status}</span>
                </div>
              </div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', paddingLeft: 52 }}>{r.reason}</p>
              <div style={{ display: 'flex', gap: 'var(--space-2)', paddingLeft: 52 }}>
                <button style={{ padding: '4px 14px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--white)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-secondary)' }}><Eye size={14} /> View Details</button>
                {r.status !== 'resolved' && (
                  <>
                    <button style={{ padding: '4px 14px', border: 'none', borderRadius: 'var(--radius)', background: 'var(--success)', color: 'var(--white)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}><CheckCircle size={14} /> Resolve</button>
                    <button style={{ padding: '4px 14px', border: 'none', borderRadius: 'var(--radius)', background: 'var(--error)', color: 'var(--white)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}><XCircle size={14} /> Dismiss</button>
                    <button style={{ padding: '4px 14px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--white)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--primary)' }}><MessageSquare size={14} /> Contact</button>
                  </>
                )}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && <p style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)' }}>No reports found.</p>}
      </div>
    </div>
  );
}
