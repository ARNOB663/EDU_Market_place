'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  { q: 'What is EDU Marketplace?', a: 'EDU Marketplace is an online platform exclusively for East Delta University students and student-owned businesses. It allows verified student sellers to create stores and sell products to both university students and the general public.' },
  { q: 'Who can sell on EDU Marketplace?', a: 'Any current East Delta University student or recent graduate can apply to become a seller. You need a valid student ID, university email, and a product or service to offer. Your application will be verified by our admin team.' },
  { q: 'How do I verify my seller account?', a: 'During the seller application process, you&apos;ll need to upload your student ID card and provide your university email. Our team reviews applications within 48 hours and grants the verified seller badge upon approval.' },
  { q: 'What payment methods are accepted?', a: 'We accept bKash, Nagad, and Cash on Delivery. More payment methods will be added in the future.' },
  { q: 'How does shipping work?', a: 'Sellers can offer campus pickup (free) or home delivery. Orders above ৳2,000 qualify for free delivery. Delivery typically takes 2-3 business days within Chittagong.' },
  { q: 'What if I receive a damaged or wrong product?', a: 'You can request a return within 7 days of delivery. Contact the seller first through the platform. If unresolved, our admin team will step in to mediate the dispute.' },
  { q: 'How do sellers get paid?', a: 'Sellers receive payouts via bKash or Nagad after successful order delivery. Payouts are processed weekly. A small platform commission (5-10%) is deducted from each sale.' },
  { q: 'Can non-EDU students buy products?', a: 'Absolutely! Anyone can browse and purchase products on EDU Marketplace. You just need to create an account. However, EDU students may get exclusive discounts and free delivery perks.' },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div style={{ padding: 'var(--space-8) 0' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 var(--space-6)' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
          <h1 style={{ fontSize: 'var(--font-3xl)', marginBottom: 'var(--space-3)' }}>Frequently Asked Questions</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Everything you need to know about EDU Marketplace</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: `1px solid ${openIndex === i ? 'var(--primary)' : 'var(--border-light)'}`, overflow: 'hidden', transition: 'border-color 0.2s' }}>
              <button onClick={() => setOpenIndex(openIndex === i ? null : i)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-5)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontWeight: 600, fontSize: 'var(--font-base)', color: openIndex === i ? 'var(--primary)' : 'var(--text-primary)' }}>
                {faq.q}
                {openIndex === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openIndex === i && (
                <div style={{ padding: '0 var(--space-5) var(--space-5)', color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 'var(--font-sm)', animation: 'fadeIn 0.2s ease' }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
