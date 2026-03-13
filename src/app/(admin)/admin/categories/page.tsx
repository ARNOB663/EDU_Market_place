'use client';
import { Plus, Edit2, Trash2, Package } from 'lucide-react';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { useState } from 'react';

export default function AdminCategoriesPage() {
  const [showForm, setShowForm] = useState(false);
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' } as const;

  const categoryData = categories.map(c => ({
    ...c,
    productCount: products.filter(p => p.categorySlug === c.slug).length,
  }));

  return (
    <div>
      <div className="dashboard-main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h1>Categories Management</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Organize products into categories</p></div>
        <button onClick={() => setShowForm(!showForm)} style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Plus size={16} /> Add Category
        </button>
      </div>

      {showForm && (
        <div style={{ ...cardStyle, padding: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
          <h3 style={{ marginBottom: 'var(--space-4)' }}>New Category</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group"><label className="form-label">Category Name *</label><input className="form-input" placeholder="e.g., Electronics" /></div>
            <div className="form-group"><label className="form-label">Slug *</label><input className="form-input" placeholder="e.g., electronics" /></div>
            <div className="form-group"><label className="form-label">Icon</label><input className="form-input" placeholder="e.g., 📱" /></div>
          </div>
          <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Brief description of the category" style={{ minHeight: 80 }} /></div>
          <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
            <button onClick={() => setShowForm(false)} style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--white)', fontSize: 'var(--font-sm)', cursor: 'pointer' }}>Cancel</button>
            <button style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer' }}>Save Category</button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
        {categoryData.map(c => (
          <div key={c.id} style={{ ...cardStyle, padding: 'var(--space-5)', transition: 'box-shadow 0.2s' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius)', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>{c.icon}</div>
                <div>
                  <h3 style={{ fontSize: 'var(--font-base)', fontWeight: 700 }}>{c.name}</h3>
                  <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>/{c.slug}</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-1)' }}>
                <button title="Edit" style={{ padding: 6, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--primary)' }}><Edit2 size={16} /></button>
                <button title="Delete" style={{ padding: 6, border: 'none', background: 'none', cursor: 'pointer', color: 'var(--error)' }}><Trash2 size={16} /></button>
              </div>
            </div>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginTop: 'var(--space-3)', lineHeight: 1.5 }}>{c.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-4)', padding: 'var(--space-2) var(--space-3)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
              <Package size={14} /> {c.productCount} products
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
