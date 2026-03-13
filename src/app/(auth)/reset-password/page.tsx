import Link from 'next/link';
import { Lock } from 'lucide-react';

export default function ResetPasswordPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div style={{ width: 56, height: 56, background: 'var(--primary)', color: 'var(--accent)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)' }}>
            <Lock size={28} />
          </div>
          <h1>Reset Password</h1>
          <p>Enter your new password below</p>
        </div>
        <form>
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input type="password" className="form-input" placeholder="Minimum 8 characters" required />
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input type="password" className="form-input" placeholder="Repeat password" required />
          </div>
          <button type="submit" style={{ width: '100%', padding: 'var(--space-3)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, fontSize: 'var(--font-base)', cursor: 'pointer' }}>
            Reset Password
          </button>
        </form>
        <p className="auth-footer"><Link href="/login">Back to Login</Link></p>
      </div>
    </div>
  );
}
