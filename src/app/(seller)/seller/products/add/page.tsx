'use client';
import Link from 'next/link';
import { ArrowLeft, Upload } from 'lucide-react';

export default function AddProductPage() {
  return (
    <div>
      <Link href="/seller/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}><ArrowLeft size={16} /> Back to Products</Link>
      <div className="dashboard-main-header"><h1>Add New Product</h1></div>

      <form>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
          <div>
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Product Information</h3>
              <div className="form-group"><label className="form-label">Product Name *</label><input className="form-input" required placeholder="Enter product name" /></div>
              <div className="form-group"><label className="form-label">Description *</label><textarea className="form-textarea" required placeholder="Describe your product in detail" style={{ minHeight: 120 }} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div className="form-group"><label className="form-label">Category *</label><select className="form-select" required><option value="">Select category</option><option>Clothing & Fashion</option><option>Handmade Crafts</option><option>Food & Snacks</option><option>Electronics</option><option>Books</option><option>Accessories</option></select></div>
                <div className="form-group"><label className="form-label">Tags</label><input className="form-input" placeholder="shirt, fashion, cotton (comma separated)" /></div>
              </div>
            </div>

            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Images</h3>
              <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)', textAlign: 'center', cursor: 'pointer' }}>
                <Upload size={32} style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }} />
                <p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>Upload product images</p>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>PNG, JPG up to 5MB each. Maximum 5 images.</p>
              </div>
            </div>

            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Specifications</h3>
              <div className="form-group"><label className="form-label">Material</label><input className="form-input" placeholder="e.g., 100% Cotton" /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div className="form-group"><label className="form-label">Weight</label><input className="form-input" placeholder="e.g., 250g" /></div>
                <div className="form-group"><label className="form-label">Dimensions</label><input className="form-input" placeholder="e.g., 30x20x5 cm" /></div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Pricing</h3>
              <div className="form-group"><label className="form-label">Regular Price (৳) *</label><input className="form-input" type="number" required placeholder="0" /></div>
              <div className="form-group"><label className="form-label">Discount Price (৳)</label><input className="form-input" type="number" placeholder="Optional" /></div>
            </div>

            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Inventory</h3>
              <div className="form-group"><label className="form-label">Stock Quantity *</label><input className="form-input" type="number" required placeholder="0" /></div>
            </div>

            <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Status</h3>
              <select className="form-select"><option value="active">Active</option><option value="draft">Draft</option></select>
            </div>

            <button type="submit" style={{ width: '100%', padding: 'var(--space-4)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, fontSize: 'var(--font-base)', cursor: 'pointer' }}>
              Add Product
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
