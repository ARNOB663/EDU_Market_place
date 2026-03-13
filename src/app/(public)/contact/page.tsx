import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--space-6)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
          <h1 style={{ fontSize: 'var(--font-3xl)', marginBottom: 'var(--space-3)' }}>Get in Touch</h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>Have questions? We&apos;d love to hear from you. Our team is always here to help.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-8)' }}>
          {/* Contact Form */}
          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-xs)' }}>
            <h2 style={{ fontSize: 'var(--font-xl)', marginBottom: 'var(--space-6)' }}>Send us a Message</h2>
            <form>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                <div className="form-group"><label className="form-label">First Name</label><input className="form-input" placeholder="First name" required /></div>
                <div className="form-group"><label className="form-label">Last Name</label><input className="form-input" placeholder="Last name" required /></div>
              </div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" placeholder="you@email.com" required /></div>
              <div className="form-group"><label className="form-label">Subject</label><select className="form-select"><option>General Inquiry</option><option>Seller Support</option><option>Order Issue</option><option>Technical Problem</option><option>Partnership</option></select></div>
              <div className="form-group"><label className="form-label">Message</label><textarea className="form-textarea" placeholder="Write your message..." required style={{ minHeight: 120 }} /></div>
              <button type="submit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)', width: '100%', padding: 'var(--space-3)', background: 'var(--primary)', color: 'var(--white)', border: 'none', borderRadius: 'var(--radius)', fontWeight: 700, cursor: 'pointer' }}>
                <Send size={16} /> Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {[
                { icon: <MapPin size={22} />, title: 'Visit Us', lines: ['East Delta University', 'Abdullah Al Noman Road', 'Nandankanan, Chittagong 4209'] },
                { icon: <Mail size={22} />, title: 'Email Us', lines: ['marketplace@edu.bd', 'support@edumarketplace.com'] },
                { icon: <Phone size={22} />, title: 'Call Us', lines: ['+880 1700-000000', '+880 31-000000'] },
                { icon: <Clock size={22} />, title: 'Working Hours', lines: ['Saturday - Thursday: 9AM - 6PM', 'Friday: Closed'] },
              ].map((c, i) => (
                <div key={i} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', display: 'flex', gap: 'var(--space-4)', boxShadow: 'var(--shadow-xs)', border: '1px solid var(--border-light)' }}>
                  <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--primary-50)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{c.icon}</div>
                  <div><h4 style={{ fontSize: 'var(--font-sm)', fontWeight: 700, marginBottom: 'var(--space-1)' }}>{c.title}</h4>{c.lines.map((l, j) => <p key={j} style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{l}</p>)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
