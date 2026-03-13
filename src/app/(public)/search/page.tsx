'use client';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '@/components/sections/ProductCard';
import { searchProducts } from '@/data/products';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const results = query ? searchProducts(query) : [];

  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--font-2xl)', marginBottom: 'var(--space-2)' }}>
          {query ? `Search results for "${query}"` : 'Search Products'}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-6)' }}>
          {results.length} product{results.length !== 1 ? 's' : ''} found
        </p>
        {results.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)' }}>
            {results.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: 'var(--space-16)', background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
            <Search size={48} style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }} />
            <h3 style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
              {query ? 'No products found' : 'Start searching'}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>
              {query ? 'Try different keywords or browse categories' : 'Enter a keyword to find products'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<div style={{padding: '5rem', textAlign: 'center'}}>Loading...</div>}><SearchContent /></Suspense>;
}
