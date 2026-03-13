import { Star, MessageSquare } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { formatDate } from '@/lib/utils';

export default function SellerReviewsPage() {
  return (
    <div>
      <div className="dashboard-main-header"><h1>Customer Reviews</h1><p>See what customers are saying about your products</p></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        {[
          { label: 'Average Rating', value: '4.7', icon: <Star size={20} fill="var(--accent)" stroke="var(--accent)" /> },
          { label: 'Total Reviews', value: `${reviews.length}`, icon: <MessageSquare size={20} /> },
          { label: '5 Star', value: `${reviews.filter(r => r.rating === 5).length}` },
          { label: '4 Star', value: `${reviews.filter(r => r.rating === 4).length}` },
        ].map((s, i) => (
          <div key={i} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--primary)', marginBottom: 'var(--space-2)' }}>{s.icon}</div>
            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: 800 }}>{s.value}</div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {reviews.map(r => (
          <div key={r.id} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-full)', background: 'var(--primary-50)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-xs)' }}>{r.customerName.charAt(0)}</div>
                <div><p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{r.customerName}</p><p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{formatDate(r.createdAt)} · {r.productName}</p></div>
              </div>
              <div style={{ display: 'flex', gap: 2 }}>{Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} fill="var(--accent)" stroke="var(--accent)" />)}</div>
            </div>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r.comment}</p>
            <button style={{ marginTop: 'var(--space-3)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><MessageSquare size={12} /> Reply</button>
          </div>
        ))}
      </div>
    </div>
  );
}
