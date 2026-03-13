'use client';
import Link from 'next/link';
import { Heart, ShoppingCart, Trash2, Star, BadgeCheck } from 'lucide-react';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

const wishlistItems = products.slice(0, 4);

export default function WishlistPage() {
  const { addItem } = useCart();
  return (
    <div>
      <div className="dashboard-main-header"><h1>My Wishlist</h1><p>{wishlistItems.length} saved items</p></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
        {wishlistItems.map(p => {
          const displayPrice = p.discountPrice || p.price;
          return (
            <div key={p.id} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', display: 'flex', gap: 'var(--space-4)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
              <div style={{ width: 80, height: 80, borderRadius: 'var(--radius)', background: 'var(--bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: 'var(--primary)', opacity: 0.2, fontSize: 'var(--font-2xl)', flexShrink: 0 }}>{p.name.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <Link href={`/product/${p.id}`} style={{ fontWeight: 600, fontSize: 'var(--font-sm)', display: 'block', marginBottom: 'var(--space-1)' }}>{p.name}</Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginBottom: 'var(--space-1)' }}>
                  <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{p.seller.name}</span>
                  {p.seller.verified && <BadgeCheck size={12} style={{ color: 'var(--primary)' }} />}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', marginBottom: 'var(--space-2)' }}>
                  <Star size={12} fill="var(--accent)" stroke="var(--accent)" />
                  <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600 }}>{p.rating}</span>
                </div>
                <p style={{ fontWeight: 800, color: 'var(--primary)', marginBottom: 'var(--space-3)' }}>{formatPrice(displayPrice)}</p>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <button onClick={() => addItem({ productId: p.id, name: p.name, price: displayPrice, image: p.images[0], sellerId: p.seller.id, sellerName: p.seller.name })} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontSize: 'var(--font-xs)', fontWeight: 600, cursor: 'pointer' }}><ShoppingCart size={14} /> Add to Cart</button>
                  <button style={{ padding: 'var(--space-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', color: 'var(--error)', background: 'var(--white)', cursor: 'pointer' }}><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
