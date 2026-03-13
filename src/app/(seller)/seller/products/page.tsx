import Link from 'next/link';
import { Plus, Edit2, Eye, Trash2 } from 'lucide-react';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';

export default function SellerProductsPage() {
  const sellerProducts = products.filter(p => p.seller.slug === 'rafiqs-fashion');

  return (
    <div>
      <div className="dashboard-main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h1>My Products</h1><p>{sellerProducts.length} products listed</p></div>
        <Link href="/seller/products/add" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', background: 'var(--primary)', color: 'var(--white)', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)' }}><Plus size={16} /> Add Product</Link>
      </div>
      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-light)' }}>
              {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ padding: 'var(--space-4)', textAlign: 'left', fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sellerProducts.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 'var(--radius)', background: 'var(--bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--primary)', opacity: 0.3, flexShrink: 0 }}>{p.name.charAt(0)}</div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{p.name}</span>
                  </div>
                </td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{p.category}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)', fontWeight: 600 }}>{formatPrice(p.discountPrice || p.price)}</td>
                <td style={{ padding: 'var(--space-3) var(--space-4)', fontSize: 'var(--font-sm)' }}><span style={{ color: p.stock > 10 ? 'var(--success)' : p.stock > 0 ? 'var(--warning)' : 'var(--error)', fontWeight: 600 }}>{p.stock}</span></td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}><span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '12px', fontWeight: 600, color: p.stock > 0 ? 'var(--success)' : 'var(--text-muted)', background: p.stock > 0 ? 'var(--success-light)' : 'var(--border-light)', textTransform: 'capitalize' }}>{p.stock > 0 ? 'active' : 'inactive'}</span></td>
                <td style={{ padding: 'var(--space-3) var(--space-4)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <button style={{ padding: 'var(--space-1)', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} title="View"><Eye size={16} /></button>
                    <button style={{ padding: 'var(--space-1)', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} title="Edit"><Edit2 size={16} /></button>
                    <button style={{ padding: 'var(--space-1)', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--error)' }} title="Delete"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
