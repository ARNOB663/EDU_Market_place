'use client';
import { GripVertical, Plus, Edit2, Trash2, Eye, EyeOff, Image } from 'lucide-react';
import { products, getFeaturedProducts } from '@/data/products';
import { categories } from '@/data/categories';
import { useState } from 'react';

const heroBanners = [
  { id: 'b1', title: 'Shop Campus Essentials', subtitle: 'Find everything you need for university life', active: true, image: '/images/banners/hero-1.jpg' },
  { id: 'b2', title: 'Handmade with Love ❤️', subtitle: 'Support student entrepreneurs and artisans', active: true, image: '/images/banners/hero-2.jpg' },
  { id: 'b3', title: 'Summer Sale — Up to 30% Off', subtitle: 'Limited time offers on selected items', active: false, image: '/images/banners/hero-3.jpg' },
];

export default function AdminHomepagePage() {
  const [banners, setBanners] = useState(heroBanners);
  const featured = getFeaturedProducts();
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>Homepage Content</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Manage the homepage banners, featured products, and categories</p></div>

      {/* Hero Banners */}
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h3>Hero Banners</h3>
          <button style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Plus size={16} /> Add Banner</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {banners.map(b => (
            <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-4)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius)', border: b.active ? '1px solid var(--success)' : '1px solid var(--border-light)', opacity: b.active ? 1 : 0.6 }}>
              <GripVertical size={20} style={{ color: 'var(--text-muted)', cursor: 'grab', flexShrink: 0 }} />
              <div style={{ width: 120, height: 54, borderRadius: 'var(--radius)', background: 'var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Image size={20} style={{ color: 'var(--text-muted)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: 'var(--font-sm)' }}>{b.title}</p>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{b.subtitle}</p>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                <span style={{ padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: '11px', fontWeight: 600, color: b.active ? 'var(--success)' : 'var(--text-muted)', background: b.active ? 'var(--success-light)' : 'var(--border-light)' }}>{b.active ? 'Active' : 'Hidden'}</span>
                <button title={b.active ? 'Hide' : 'Show'} onClick={() => setBanners(banners.map(x => x.id === b.id ? { ...x, active: !x.active } : x))} style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: b.active ? 'var(--success)' : 'var(--text-muted)' }}>{b.active ? <Eye size={16} /> : <EyeOff size={16} />}</button>
                <button title="Edit" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--primary)' }}><Edit2 size={16} /></button>
                <button title="Delete" style={{ padding: 4, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--error)' }}><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h3>Featured Products ({featured.length})</h3>
          <button style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--white)', fontSize: 'var(--font-sm)', cursor: 'pointer' }}>Manage Selection</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--space-3)' }}>
          {featured.map(p => (
            <div key={p.id} style={{ padding: 'var(--space-3)', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div style={{ width: 40, height: 40, borderRadius: 'var(--radius)', background: 'var(--bg-secondary)', flexShrink: 0 }} />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <p style={{ fontWeight: 600, fontSize: 'var(--font-xs)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</p>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{p.seller.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Categories */}
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
          <h3>Featured Categories ({categories.length})</h3>
          <button style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--white)', fontSize: 'var(--font-sm)', cursor: 'pointer' }}>Reorder</button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          {categories.map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)' }}>
              <span>{c.icon}</span> {c.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
