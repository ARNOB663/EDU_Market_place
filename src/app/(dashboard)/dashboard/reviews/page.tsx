import { Star } from 'lucide-react';
import { reviews } from '@/data/reviews';
import { formatDate } from '@/lib/utils';

export default function ReviewsPage() {
  const customerReviews = reviews.filter(r => r.customerId === 'u1');
  return (
    <div>
      <div className="dashboard-main-header"><h1>My Reviews</h1><p>{customerReviews.length} reviews written</p></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {customerReviews.map(r => (
          <div key={r.id} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
              <div>
                <h3 style={{ fontSize: 'var(--font-base)', marginBottom: 'var(--space-1)' }}>{r.productName}</h3>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>Reviewed on {formatDate(r.createdAt)}</p>
              </div>
              <div style={{ display: 'flex', gap: 2 }}>
                {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={14} fill="var(--accent)" stroke="var(--accent)" />)}
              </div>
            </div>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r.comment}</p>
            <div style={{ marginTop: 'var(--space-3)', display: 'flex', gap: 'var(--space-2)' }}>
              <button style={{ padding: 'var(--space-1) var(--space-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}>Edit Review</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
