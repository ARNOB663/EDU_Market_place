import Link from 'next/link';
import { Mail, Store, ArrowLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div style={{ width: 56, height: 56, background: 'var(--primary)', color: 'var(--accent)', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)' }}>
            <Mail size={28} />
          </div>
          <h1>Forgot Password?</h1>
          <p>Enter your email and we&apos;ll send you a reset link</p>
        </div>
        <form>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" placeholder="you@student.edu.bd" required />
          </div>
          <button type="submit" style={{ width: '100%', padding: 'var(--space-3)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, fontSize: 'var(--font-base)', cursor: 'pointer' }}>
            Send Reset Link
          </button>
        </form>
        <p className="auth-footer" style={{ marginTop: 'var(--space-6)' }}>
          <Link href="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--primary)', fontWeight: 600 }}>
            <ArrowLeft size={16} /> Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}
