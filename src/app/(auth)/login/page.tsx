'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, Store } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import styles from './auth.module.css';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login('customer');
    window.location.href = '/dashboard';
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className={styles.logoIcon}><Store size={28} /></div>
          <h1>Welcome Back</h1>
          <p>Sign in to your EDU Marketplace account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div className={styles.inputIcon}>
              <Mail size={18} className={styles.icon} />
              <input type="email" className="form-input" style={{ paddingLeft: '42px' }} placeholder="you@student.edu.bd" required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">
              Password
              <Link href="/forgot-password" className={styles.forgotLink}>Forgot?</Link>
            </label>
            <div className={styles.inputIcon}>
              <Lock size={18} className={styles.icon} />
              <input type={showPassword ? 'text' : 'password'} className="form-input" style={{ paddingLeft: '42px', paddingRight: '42px' }} placeholder="••••••••" required />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <button type="submit" className={styles.submitBtn}>Sign In</button>
        </form>

        <div className="auth-divider">or</div>

        <div className={styles.demoSection}>
          <p className={styles.demoLabel}>Quick Demo Access</p>
          <div className={styles.demoButtons}>
            <button className={styles.demoBtn} onClick={() => { login('customer'); window.location.href = '/dashboard'; }}>Customer</button>
            <button className={styles.demoBtn} onClick={() => { login('seller'); window.location.href = '/seller'; }}>Seller</button>
            <button className={styles.demoBtn} onClick={() => { login('admin'); window.location.href = '/admin'; }}>Admin</button>
          </div>
        </div>

        <p className="auth-footer">Don&apos;t have an account? <Link href="/register">Sign Up</Link></p>
      </div>
    </div>
  );
}
