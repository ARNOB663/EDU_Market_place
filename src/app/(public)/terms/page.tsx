export default function TermsPage() {
  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 var(--space-6)' }}>
        <h1 style={{ fontSize: 'var(--font-3xl)', marginBottom: 'var(--space-2)' }}>Terms & Conditions</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-8)', fontSize: 'var(--font-sm)' }}>Last updated: January 1, 2025</p>
        <div style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-xs)', color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 'var(--font-sm)' }}>
          {[
            { title: '1. Acceptance of Terms', text: 'By accessing or using EDU Marketplace, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our platform.' },
            { title: '2. User Accounts', text: 'You must provide accurate information when creating an account. You are responsible for maintaining the security of your account. EDU Marketplace reserves the right to suspend or terminate accounts that violate our policies.' },
            { title: '3. Seller Verification', text: 'All sellers must be verified as current or recent East Delta University students. Submitting false verification documents will result in immediate account termination and may be reported to university authorities.' },
            { title: '4. Products & Listings', text: 'Sellers are responsible for the accuracy of their product listings. Prohibited items include illegal products, counterfeit goods, academic dishonesty services, and any items violating university policies. EDU Marketplace reserves the right to remove any listing at any time.' },
            { title: '5. Orders & Payments', text: 'All orders are agreements between buyers and sellers. EDU Marketplace facilitates the transaction but is not a party to it. Payment is processed through our supported methods (bKash, Nagad, COD). A platform commission of 5-10% is charged on each sale.' },
            { title: '6. Returns & Refunds', text: 'Buyers may request returns within 7 days of receiving a product. Products must be in original condition. Refunds are processed within 3-5 business days after the return is approved.' },
            { title: '7. Intellectual Property', text: 'All content on EDU Marketplace, including logos, designs, and text, is the property of EDU Marketplace or its content suppliers. Sellers retain ownership of their product images and descriptions.' },
            { title: '8. Limitation of Liability', text: 'EDU Marketplace is not liable for the quality of products sold by third-party sellers. We provide a platform for transactions and work to resolve disputes fairly, but cannot guarantee the outcome of any transaction.' },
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
