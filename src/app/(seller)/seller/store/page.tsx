'use client';
import { BadgeCheck, Edit2 } from 'lucide-react';

export default function SellerStorePage() {
  return (
    <div>
      <div className="dashboard-main-header"><h1>My Store</h1><p>Manage your store profile and settings</p></div>
      <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', marginBottom: 'var(--space-6)', color: 'var(--white)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
          <div style={{ width: 72, height: 72, borderRadius: 'var(--radius-full)', background: 'var(--accent)', color: 'var(--primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-2xl)', fontWeight: 800 }}>R</div>
          <div><div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-1)' }}><h2 style={{ fontSize: 'var(--font-xl)', color: 'var(--white)' }}>Rafiq&apos;s Fashion</h2><BadgeCheck size={20} style={{ color: 'var(--accent)' }} /></div><p style={{ opacity: 0.7 }}>BBA Student — Business Administration</p></div>
        </div>
      </div>

      <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
          <h3>Store Information</h3>
          <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}><Edit2 size={14} /> Edit</button>
        </div>
        <form>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group"><label className="form-label">Store Name</label><input className="form-input" defaultValue="Rafiq's Fashion" /></div>
            <div className="form-group"><label className="form-label">Category</label><select className="form-select"><option>Clothing & Fashion</option></select></div>
          </div>
          <div className="form-group"><label className="form-label">Store Description</label><textarea className="form-textarea" defaultValue="Trendy, affordable clothing designed for university students. Quality meets style at the best prices." /></div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group"><label className="form-label">Contact Email</label><input className="form-input" type="email" defaultValue="rafiq@student.edu.bd" /></div>
            <div className="form-group"><label className="form-label">Phone</label><input className="form-input" type="tel" defaultValue="+880 1756-789012" /></div>
          </div>
          <button style={{ padding: 'var(--space-3) var(--space-6)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, cursor: 'pointer' }}>Save Changes</button>
        </form>
      </div>
    </div>
  );
}
