'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { BadgeCheck, Star, MapPin, Mail, Phone, Calendar } from 'lucide-react';
import ProductCard from '@/components/sections/ProductCard';
import { getSellerBySlug } from '@/data/sellers';
import { getProductsBySeller } from '@/data/products';
import { formatDate } from '@/lib/utils';

export default function StorePage() {
  const params = useParams();
  const seller = getSellerBySlug(params.slug as string);
  const sellerProducts = seller ? getProductsBySeller(seller.slug) : [];

  if (!seller) return <div style={{ textAlign: 'center', padding: '5rem' }}><h1>Store Not Found</h1><Link href="/shop" style={{ color: 'var(--primary)', fontWeight: 600, marginTop: '1rem', display: 'inline-block' }}>Back to Shop</Link></div>;

  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--space-6)' }}>
        {/* Store Banner */}
        <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', borderRadius: 'var(--radius-xl)', padding: 'var(--space-10) var(--space-8)', marginBottom: 'var(--space-8)', color: 'var(--white)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
            <div style={{ width: 80, height: 80, borderRadius: 'var(--radius-full)', background: 'var(--accent)', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-3xl)', fontWeight: 800 }}>
              {seller.name.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', color: 'var(--white)' }}>{seller.name}</h1>
                {seller.verified && <BadgeCheck size={22} style={{ color: 'var(--accent)' }} />}
              </div>
              <p style={{ opacity: 0.8, marginBottom: 'var(--space-3)', maxWidth: 500 }}>{seller.description}</p>
              <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap', fontSize: 'var(--font-sm)', opacity: 0.8 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><Star size={14} fill="var(--accent)" stroke="var(--accent)" /> {seller.rating} ({seller.reviewCount} reviews)</span>
                <span>{seller.productCount} products</span>
                <span>{seller.totalSales} sales</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)' }}><Calendar size={14} /> Joined {formatDate(seller.joinedAt)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Seller Info Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
          {seller.verified && (
            <div style={{ background: 'var(--success-light)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <BadgeCheck size={20} style={{ color: 'var(--success)' }} /> <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>Verified EDU Student — {seller.department}</span>
            </div>
          )}
          <div style={{ background: 'var(--white)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)', border: '1px solid var(--border-light)' }}>
            <Mail size={18} style={{ color: 'var(--text-muted)' }} /> <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{seller.contactEmail}</span>
          </div>
          <div style={{ background: 'var(--white)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)', border: '1px solid var(--border-light)' }}>
            <Phone size={18} style={{ color: 'var(--text-muted)' }} /> <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{seller.phone}</span>
          </div>
        </div>

        {/* Products */}
        <h2 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--space-6)' }}>Products by {seller.name}</h2>
        {sellerProducts.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)' }}>
            {sellerProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: 'var(--space-16)', background: 'var(--white)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>No products available yet</h3>
          </div>
        )}
      </div>
    </div>
  );
}
