'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Upload, Save } from 'lucide-react';
import { getProductById } from '@/data/products';
import { useState } from 'react';

export default function EditProductPage() {
  const params = useParams();
  const product = getProductById(params.id as string);

  const [name, setName] = useState(product?.name || '');
  const [description, setDescription] = useState(product?.description || '');
  const [category, setCategory] = useState(product?.category || '');
  const [tags, setTags] = useState(product?.tags.join(', ') || '');
  const [price, setPrice] = useState(product?.price || 0);
  const [discountPrice, setDiscountPrice] = useState(product?.discountPrice || 0);
  const [stock, setStock] = useState(product?.stock || 0);
  const [material, setMaterial] = useState(product?.specifications?.Material || product?.specifications?.Cover || '');
  const [weight, setWeight] = useState(product?.specifications?.Weight || '');
  const [dimensions, setDimensions] = useState(product?.specifications?.Size || product?.specifications?.Dimensions || '');
  const [status, setStatus] = useState('active');

  if (!product) {
    return (
      <div>
        <Link href="/seller/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}><ArrowLeft size={16} /> Back to Products</Link>
        <div className="dashboard-main-header"><h1>Product Not Found</h1></div>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)', textAlign: 'center', border: '1px solid var(--border-light)' }}>
          <p style={{ color: 'var(--text-secondary)' }}>The product you are trying to edit does not exist.</p>
        </div>
      </div>
    );
  }

  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' };

  return (
    <div>
      <Link href="/seller/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}><ArrowLeft size={16} /> Back to Products</Link>
      <div className="dashboard-main-header">
        <h1>Edit Product</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Editing: <strong>{product.name}</strong> (SKU: {product.sku})</p>
      </div>

      <form>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-6)' }}>
          <div>
            <div style={cardStyle}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Product Information</h3>
              <div className="form-group"><label className="form-label">Product Name *</label><input className="form-input" required value={name} onChange={e => setName(e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Description *</label><textarea className="form-textarea" required value={description} onChange={e => setDescription(e.target.value)} style={{ minHeight: 120 }} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div className="form-group"><label className="form-label">Category *</label>
                  <select className="form-select" required value={category} onChange={e => setCategory(e.target.value)}>
                    <option value="">Select category</option>
                    <option>Clothing</option><option>Handmade Crafts</option><option>Food</option><option>Electronics</option><option>Books</option><option>Accessories</option>
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Tags</label><input className="form-input" value={tags} onChange={e => setTags(e.target.value)} placeholder="comma separated" /></div>
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Images</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
                {product.images.map((img, i) => (
                  <div key={i} style={{ position: 'relative', aspectRatio: '1', background: 'var(--bg-secondary)', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
                    Image {i + 1}
                  </div>
                ))}
              </div>
              <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', textAlign: 'center', cursor: 'pointer' }}>
                <Upload size={28} style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }} />
                <p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>Upload more images</p>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>PNG, JPG up to 5MB each. Maximum 5 images.</p>
              </div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Specifications</h3>
              <div className="form-group"><label className="form-label">Material</label><input className="form-input" value={material} onChange={e => setMaterial(e.target.value)} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div className="form-group"><label className="form-label">Weight</label><input className="form-input" value={weight} onChange={e => setWeight(e.target.value)} /></div>
                <div className="form-group"><label className="form-label">Dimensions</label><input className="form-input" value={dimensions} onChange={e => setDimensions(e.target.value)} /></div>
              </div>
            </div>
          </div>

          <div>
            <div style={cardStyle}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Pricing</h3>
              <div className="form-group"><label className="form-label">Regular Price (৳) *</label><input className="form-input" type="number" required value={price} onChange={e => setPrice(Number(e.target.value))} /></div>
              <div className="form-group"><label className="form-label">Discount Price (৳)</label><input className="form-input" type="number" value={discountPrice || ''} onChange={e => setDiscountPrice(Number(e.target.value))} placeholder="Optional" /></div>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Inventory</h3>
              <div className="form-group"><label className="form-label">Stock Quantity *</label><input className="form-input" type="number" required value={stock} onChange={e => setStock(Number(e.target.value))} /></div>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-1)' }}>Current: {product.stock} in stock</p>
            </div>

            <div style={cardStyle}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Status</h3>
              <select className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="out-of-stock">Out of Stock</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
              <button type="submit" style={{ flex: 1, padding: 'var(--space-4)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, fontSize: 'var(--font-base)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
                <Save size={18} /> Save Changes
              </button>
            </div>
            <Link href="/seller/products" style={{ display: 'block', textAlign: 'center', marginTop: 'var(--space-3)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)' }}>Cancel</Link>
          </div>
        </div>
      </form>
    </div>
  );
}
