'use client';
export default function ProfilePage() {
  return (
    <div>
      <div className="dashboard-main-header"><h1>My Profile</h1><p>Manage your account information</p></div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 'var(--space-6)' }}>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', textAlign: 'center', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', height: 'fit-content' }}>
          <div style={{ width: 80, height: 80, borderRadius: 'var(--radius-full)', background: 'var(--primary)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--font-2xl)', fontWeight: 800, margin: '0 auto var(--space-4)' }}>T</div>
          <h3 style={{ marginBottom: 'var(--space-1)' }}>Tanha Akter</h3>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }}>Customer since Sep 2024</p>
          <button style={{ padding: 'var(--space-2) var(--space-4)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', background: 'var(--white)', cursor: 'pointer' }}>Change Photo</button>
        </div>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
          <h3 style={{ marginBottom: 'var(--space-6)' }}>Personal Information</h3>
          <form>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div className="form-group"><label className="form-label">First Name</label><input className="form-input" defaultValue="Tanha" /></div>
              <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" defaultValue="Akter" /></div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" defaultValue="tanha@student.edu.bd" /></div>
              <div className="form-group"><label className="form-label">Phone</label><input className="form-input" type="tel" defaultValue="+880 1745-123456" /></div>
            </div>
            <div style={{ borderTop: '1px solid var(--border-light)', marginTop: 'var(--space-6)', paddingTop: 'var(--space-6)' }}>
              <h3 style={{ marginBottom: 'var(--space-4)' }}>Change Password</h3>
              <div className="form-group"><label className="form-label">Current Password</label><input className="form-input" type="password" placeholder="••••••••" /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div className="form-group"><label className="form-label">New Password</label><input className="form-input" type="password" placeholder="••••••••" /></div>
                <div className="form-group"><label className="form-label">Confirm</label><input className="form-input" type="password" placeholder="••••••••" /></div>
              </div>
            </div>
            <button type="submit" style={{ padding: 'var(--space-3) var(--space-6)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, cursor: 'pointer', marginTop: 'var(--space-4)' }}>Save Changes</button>
          </form>
        </div>
      </div>
    </div>
  );
}
