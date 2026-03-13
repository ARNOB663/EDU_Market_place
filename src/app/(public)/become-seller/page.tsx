import Link from 'next/link';
import { BadgeCheck, TrendingUp, Users, ShieldCheck, Star, ArrowRight, GraduationCap, Wallet, Megaphone } from 'lucide-react';

export default function BecomeSellerPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', padding: 'var(--space-20) var(--space-6)', textAlign: 'center', color: 'var(--white)' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-2) var(--space-4)', background: 'rgba(212,160,23,0.15)', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--accent-light)', marginBottom: 'var(--space-6)', border: '1px solid rgba(212,160,23,0.2)' }}>
            <GraduationCap size={16} /> For East Delta University Students
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 'var(--space-4)', color: 'var(--white)' }}>Turn Your Passion Into a Business</h1>
          <p style={{ fontSize: 'var(--font-lg)', opacity: 0.7, marginBottom: 'var(--space-8)', lineHeight: 1.7 }}>Join EDU Marketplace as a verified student seller. Reach thousands of customers, build your brand, and start earning while you study.</p>
          <Link href="/seller-application" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-4) var(--space-8)', background: 'var(--accent)', color: 'var(--primary-dark)', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: 'var(--font-lg)' }}>
            Apply Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Benefits */}
      <section style={{ padding: 'var(--space-16) var(--space-6)' }}>
        <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 'var(--font-2xl)', marginBottom: 'var(--space-3)' }}>Why Sell on EDU Marketplace?</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 'var(--space-10)', maxWidth: 500, margin: '0 auto var(--space-10)' }}>Benefits that help you grow as a student entrepreneur</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-6)' }}>
            {[
              { icon: <Users size={28} />, title: 'Access to Campus Community', desc: 'Reach 5,000+ EDU students and faculty directly. Your customers are just around the corner.' },
              { icon: <BadgeCheck size={28} />, title: 'Verified Seller Badge', desc: 'Stand out with a verified EDU student badge that builds instant trust with buyers.' },
              { icon: <Wallet size={28} />, title: 'Easy Payouts', desc: 'Receive your earnings directly via bKash or Nagad. No complex banking needed.' },
              { icon: <TrendingUp size={28} />, title: 'Sales Analytics', desc: 'Track your performance with detailed analytics — revenue, orders, and customer insights.' },
              { icon: <Megaphone size={28} />, title: 'Marketing Support', desc: 'Featured products, homepage placement, and social media promotion for top sellers.' },
              { icon: <ShieldCheck size={28} />, title: 'Safe & Secure', desc: 'Secure transactions, dispute resolution, and admin support to protect your business.' },
            ].map((b, i) => (
              <div key={i} style={{ background: 'var(--white)', padding: 'var(--space-8)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)', textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'var(--primary-50)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)' }}>{b.icon}</div>
                <h3 style={{ fontSize: 'var(--font-base)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>{b.title}</h3>
                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section style={{ background: 'var(--white)', padding: 'var(--space-16) var(--space-6)' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: 'var(--space-8)' }}>Requirements</h2>
          {['Current East Delta University student (or recent graduate)', 'Valid student ID card', 'University email address (.edu.bd)', 'A product or service to sell', 'Basic smartphone for managing orders'].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
              <div style={{ width: 28, height: 28, borderRadius: 'var(--radius-full)', background: 'var(--primary)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-xs)', flexShrink: 0 }}>{i + 1}</div>
              <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{r}</span>
            </div>
          ))}
          <Link href="/seller-application" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', marginTop: 'var(--space-8)', padding: 'var(--space-3) var(--space-8)', background: 'var(--primary)', color: 'var(--white)', borderRadius: 'var(--radius-full)', fontWeight: 700 }}>
            Start Your Application <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
