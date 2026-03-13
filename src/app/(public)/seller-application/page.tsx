'use client';
import { Upload, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SellerApplicationPage() {
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); alert('Application submitted! We will review and get back to you within 48 hours.'); };

  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 var(--space-6)' }}>
        <Link href="/become-seller" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-6)' }}>
          <ArrowLeft size={16} /> Back to Become a Seller
        </Link>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-10)', boxShadow: 'var(--shadow)' }}>
          <h1 style={{ fontSize: 'var(--font-2xl)', marginBottom: 'var(--space-2)' }}>Seller Application</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-8)' }}>Fill out the form below to apply as a seller. We&apos;ll review your application within 48 hours.</p>

          <form onSubmit={handleSubmit}>
            <h3 style={{ fontSize: 'var(--font-base)', marginBottom: 'var(--space-4)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--border-light)' }}>Personal Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" required placeholder="Your full name" /></div>
              <div className="form-group"><label className="form-label">Student ID *</label><input className="form-input" required placeholder="EDU-2024-XXXX" /></div>
              <div className="form-group"><label className="form-label">Department *</label><select className="form-select" required><option value="">Select department</option><option>Computer Science</option><option>Business Administration</option><option>Fine Arts</option><option>Fashion Design</option><option>English Literature</option><option>Media Studies</option><option>Other</option></select></div>
              <div className="form-group"><label className="form-label">University Email *</label><input className="form-input" type="email" required placeholder="you@student.edu.bd" /></div>
              <div className="form-group"><label className="form-label">Phone Number *</label><input className="form-input" type="tel" required placeholder="+880 1XXX-XXXXXX" /></div>
            </div>

            <h3 style={{ fontSize: 'var(--font-base)', marginTop: 'var(--space-6)', marginBottom: 'var(--space-4)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--border-light)' }}>Business Information</h3>
            <div className="form-group"><label className="form-label">Store / Business Name *</label><input className="form-input" required placeholder="Your store name" /></div>
            <div className="form-group"><label className="form-label">Product Type *</label><select className="form-select" required><option value="">What will you sell?</option><option>Clothing & Fashion</option><option>Handmade Crafts</option><option>Food & Snacks</option><option>Electronics</option><option>Books</option><option>Accessories</option><option>Services</option><option>Other</option></select></div>
            <div className="form-group"><label className="form-label">Brief Description *</label><textarea className="form-textarea" required placeholder="Tell us about your products and what makes them special" /></div>

            <h3 style={{ fontSize: 'var(--font-base)', marginTop: 'var(--space-6)', marginBottom: 'var(--space-4)', paddingBottom: 'var(--space-2)', borderBottom: '1px solid var(--border-light)' }}>Verification Documents</h3>
            <div className="form-group">
              <label className="form-label">Upload Student ID Card *</label>
              <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-8)', textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.2s' }}>
                <Upload size={32} style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-2)' }} />
                <p style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>Click to upload or drag & drop</p>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>PNG, JPG up to 5MB</p>
                <input type="file" accept="image/*" style={{ display: 'none' }} />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
              <input type="checkbox" required style={{ marginTop: 4, accentColor: 'var(--primary)' }} />
              <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>I confirm that I am a current student of East Delta University and agree to the <Link href="/terms" style={{ color: 'var(--primary)', fontWeight: 600 }}>Seller Terms</Link>.</span>
            </div>

            <button type="submit" style={{ width: '100%', padding: 'var(--space-4)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, fontSize: 'var(--font-base)', cursor: 'pointer' }}>
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
