'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import ProductCard from '@/components/sections/ProductCard';
import { getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const category = getCategoryBySlug(slug);
  const categoryProducts = getProductsByCategory(slug);

  if (!category) return <div style={{ textAlign: 'center', padding: '5rem' }}><h1>Category Not Found</h1><Link href="/shop" style={{ color: 'var(--primary)', fontWeight: 600, marginTop: '1rem', display: 'inline-block' }}>Back to Shop</Link></div>;

  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--space-6)' }}>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-sm)', color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>
          <Link href="/">Home</Link><ChevronRight size={14} /><Link href="/shop">Shop</Link><ChevronRight size={14} /><span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{category.name}</span>
        </nav>
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h1 style={{ fontSize: 'var(--font-2xl)', marginBottom: 'var(--space-2)' }}>{category.name}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{category.description}</p>
        </div>
        {categoryProducts.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)' }}>
            {categoryProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: 'var(--space-16)', background: 'var(--white)', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>No products in this category yet</h3>
          </div>
        )}
      </div>
    </div>
  );
}
