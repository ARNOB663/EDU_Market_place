import { GraduationCap, Users, ShoppingBag, Heart, Target, Eye } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <section style={{ background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))', padding: 'var(--space-20) var(--space-6)', textAlign: 'center', color: 'var(--white)' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 'var(--space-4)', color: 'var(--white)' }}>About EDU Marketplace</h1>
        <p style={{ fontSize: 'var(--font-lg)', opacity: 0.7, maxWidth: 600, margin: '0 auto' }}>Empowering East Delta University students to build businesses, connect with customers, and grow together.</p>
      </section>

      <section style={{ padding: 'var(--space-16) var(--space-6)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)', marginBottom: 'var(--space-16)' }}>
            <div><div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'var(--primary-50)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-4)' }}><Target size={28} /></div><h3 style={{ marginBottom: 'var(--space-2)' }}>Our Mission</h3><p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>To create a thriving digital marketplace that enables East Delta University students to launch and grow their entrepreneurial ventures while providing the campus community with unique, quality products.</p></div>
            <div><div style={{ width: 56, height: 56, borderRadius: 'var(--radius-lg)', background: 'var(--accent-50)', color: 'var(--accent-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-4)' }}><Eye size={28} /></div><h3 style={{ marginBottom: 'var(--space-2)' }}>Our Vision</h3><p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>To become Bangladesh&apos;s leading university marketplace, inspiring student entrepreneurship and creating a model for campus-based e-commerce nationwide.</p></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-6)', marginBottom: 'var(--space-16)' }}>
            {[{ icon: <Users size={24} />, value: '2,000+', label: 'Happy Customers' }, { icon: <ShoppingBag size={24} />, value: '500+', label: 'Products' }, { icon: <GraduationCap size={24} />, value: '50+', label: 'Student Sellers' }, { icon: <Heart size={24} />, value: '4.8', label: 'Avg Rating' }].map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: 'var(--space-6)', background: 'var(--white)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xs)' }}>
                <div style={{ color: 'var(--primary)', marginBottom: 'var(--space-3)', display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
                <div style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, color: 'var(--primary)' }}>{s.value}</div>
                <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-xs)' }}>
            <h2 style={{ marginBottom: 'var(--space-4)' }}>Our Story</h2>
            <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              <p style={{ marginBottom: 'var(--space-4)' }}>EDU Marketplace was born from a simple observation: talented East Delta University students were creating amazing products — from handmade crafts and custom clothing to delicious homemade food — but lacked a platform to reach customers beyond word-of-mouth.</p>
              <p style={{ marginBottom: 'var(--space-4)' }}>Founded by a group of entrepreneurial CSE students, our platform bridges the gap between creative student sellers and eager buyers both on and off campus. We verify every seller as a genuine EDU student, ensuring trust and authenticity in every transaction.</p>
              <p>Today, EDU Marketplace is more than just an e-commerce site — it&apos;s a community that nurtures student businesses, celebrates creativity, and makes campus life more vibrant.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
