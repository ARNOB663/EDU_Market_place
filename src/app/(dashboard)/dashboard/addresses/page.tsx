'use client';
import { Plus, Edit2, Trash2, MapPin } from 'lucide-react';

const addresses = [
  { id: 1, label: 'Campus Hostel', name: 'Tanha Akter', address: 'EDU Campus, Block A, Room 204', area: 'Nandankanan', city: 'Chittagong', phone: '+880 1745-123456', isDefault: true },
  { id: 2, label: 'Home', name: 'Tanha Akter', address: '25/B, Halishahar R/A', area: 'Halishahar', city: 'Chittagong', phone: '+880 1745-123456', isDefault: false },
];

export default function AddressesPage() {
  return (
    <div>
      <div className="dashboard-main-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h1>My Addresses</h1><p>Manage your delivery addresses</p></div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 600, fontSize: 'var(--font-sm)', cursor: 'pointer' }}><Plus size={16} /> Add Address</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
        {addresses.map(addr => (
          <div key={addr.id} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-xs)', border: `1px solid ${addr.isDefault ? 'var(--primary)' : 'var(--border-light)'}`, position: 'relative' }}>
            {addr.isDefault && <span style={{ position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)', padding: '2px 8px', background: 'var(--primary)', color: 'var(--white)', fontSize: '11px', fontWeight: 600, borderRadius: 'var(--radius-full)' }}>Default</span>}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)' }}>
              <MapPin size={16} style={{ color: 'var(--primary)' }} />
              <h3 style={{ fontSize: 'var(--font-base)' }}>{addr.label}</h3>
            </div>
            <p style={{ fontWeight: 600, fontSize: 'var(--font-sm)', marginBottom: 'var(--space-1)' }}>{addr.name}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-1)' }}>{addr.address}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-1)' }}>{addr.area}, {addr.city}</p>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>{addr.phone}</p>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}><Edit2 size={14} /> Edit</button>
              <button style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', padding: 'var(--space-2) var(--space-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-xs)', color: 'var(--error)', background: 'var(--white)', cursor: 'pointer' }}><Trash2 size={14} /> Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
