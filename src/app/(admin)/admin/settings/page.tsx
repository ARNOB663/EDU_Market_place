'use client';
import { Save, Globe, CreditCard, Truck, Image } from 'lucide-react';
import { useState } from 'react';

export default function AdminSettingsPage() {
  const [platformName, setPlatformName] = useState('EDU Marketplace');
  const [tagline, setTagline] = useState('Your Campus. Your Market.');
  const [contactEmail, setContactEmail] = useState('support@edu-marketplace.com');
  const [contactPhone, setContactPhone] = useState('+880 1800-123456');
  const [address, setAddress] = useState('East Delta University, Nandankanan, Chittagong');
  const [currency, setCurrency] = useState('BDT');
  const [shippingDefault, setShippingDefault] = useState(60);
  const [freeShippingMin, setFreeShippingMin] = useState(2000);
  const cardStyle = { background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', marginBottom: 'var(--space-6)' } as const;

  return (
    <div>
      <div className="dashboard-main-header"><h1>System Settings</h1><p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)' }}>Configure platform-wide settings</p></div>

      {/* Platform Info */}
      <div style={cardStyle}>
        <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Globe size={18} /> Platform Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <div className="form-group"><label className="form-label">Platform Name</label><input className="form-input" value={platformName} onChange={e => setPlatformName(e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Tagline</label><input className="form-input" value={tagline} onChange={e => setTagline(e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Contact Email</label><input className="form-input" type="email" value={contactEmail} onChange={e => setContactEmail(e.target.value)} /></div>
          <div className="form-group"><label className="form-label">Contact Phone</label><input className="form-input" value={contactPhone} onChange={e => setContactPhone(e.target.value)} /></div>
        </div>
        <div className="form-group"><label className="form-label">Address</label><input className="form-input" value={address} onChange={e => setAddress(e.target.value)} /></div>
        <div className="form-group">
          <label className="form-label">Platform Logo</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
            <div style={{ width: 80, height: 80, borderRadius: 'var(--radius)', background: 'var(--primary-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border)' }}><Image size={24} style={{ color: 'var(--text-muted)' }} /></div>
            <button style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--white)', fontSize: 'var(--font-sm)', cursor: 'pointer' }}>Upload Logo</button>
          </div>
        </div>
        <button style={{ padding: 'var(--space-3) var(--space-5)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Save size={16} /> Save Platform Info</button>
      </div>

      {/* Payment Settings */}
      <div style={cardStyle}>
        <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><CreditCard size={18} /> Payment Settings</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <div className="form-group"><label className="form-label">Currency</label>
            <select className="form-select" value={currency} onChange={e => setCurrency(e.target.value)}>
              <option value="BDT">BDT (৳ — Bangladeshi Taka)</option>
              <option value="USD">USD ($ — US Dollar)</option>
            </select>
          </div>
          <div />
        </div>
        <h4 style={{ fontSize: 'var(--font-sm)', fontWeight: 600, marginBottom: 'var(--space-3)', marginTop: 'var(--space-2)' }}>Accepted Payment Methods</h4>
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
          {['bKash', 'Nagad', 'Cash on Delivery', 'Bank Transfer'].map(m => (
            <label key={m} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius)', border: '1px solid var(--border-light)', fontSize: 'var(--font-sm)', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked /> {m}
            </label>
          ))}
        </div>
        <button style={{ padding: 'var(--space-3) var(--space-5)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Save size={16} /> Save Payment Settings</button>
      </div>

      {/* Shipping Settings */}
      <div style={cardStyle}>
        <h3 style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Truck size={18} /> Shipping Settings</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <div className="form-group"><label className="form-label">Default Shipping Fee (৳)</label><input className="form-input" type="number" value={shippingDefault} onChange={e => setShippingDefault(Number(e.target.value))} /></div>
          <div className="form-group"><label className="form-label">Free Shipping Minimum (৳)</label><input className="form-input" type="number" value={freeShippingMin} onChange={e => setFreeShippingMin(Number(e.target.value))} /></div>
        </div>
        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }}>Orders above the free shipping minimum will have shipping fees waived.</p>
        <button style={{ padding: 'var(--space-3) var(--space-5)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><Save size={16} /> Save Shipping Settings</button>
      </div>
    </div>
  );
}
