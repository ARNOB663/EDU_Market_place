export default function PrivacyPage() {
  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--font-3xl)', marginBottom: 'var(--space-2)' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-8)', fontSize: 'var(--font-sm)' }}>Last updated: January 1, 2025</p>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-xs)', color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 'var(--font-sm)' }}>
          {[
            { title: '1. Information We Collect', text: 'We collect personal information such as name, email, phone number, and address when you create an account or place an order. For sellers, we also collect student ID and university verification documents.' },
            { title: '2. How We Use Your Information', text: 'Your information is used to process orders, verify seller accounts, improve our services, and communicate important updates. We do not sell your personal data to third parties.' },
            { title: '3. Data Security', text: 'We implement industry-standard security measures to protect your personal data. However, no method of transmission over the internet is 100% secure. We encourage users to protect their account credentials.' },
            { title: '4. Cookies', text: 'Our website uses cookies to improve user experience, remember preferences, and analyze site traffic. You can control cookie settings through your browser.' },
            { title: '5. Third-Party Services', text: 'We may use third-party services for payment processing (bKash, Nagad) and analytics. These services have their own privacy policies, and we encourage you to review them.' },
            { title: '6. Your Rights', text: 'You can access, update, or delete your personal information at any time through your account settings. For account deletion requests, please contact our support team.' },
            { title: '7. Contact', text: 'For privacy-related inquiries, contact us at privacy@edumarketplace.com or visit our Contact page.' },
          ].map((s, i) => (
            <div key={i} style={{ marginBottom: 'var(--space-6)' }}>
              <h3 style={{ fontSize: 'var(--font-base)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
