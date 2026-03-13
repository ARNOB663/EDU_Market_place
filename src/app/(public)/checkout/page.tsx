'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from '@/lib/constants';
import { Lock, CreditCard, Truck, ChevronRight } from 'lucide-react';
import styles from './checkout.module.css';

export default function CheckoutPage() {
  const { items, getSubtotal, clearCart } = useCart();
  const subtotal = getSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const [paymentMethod, setPaymentMethod] = useState('bkash');

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    window.location.href = '/order-success';
  };

  if (items.length === 0) {
    return (
      <div className={styles.emptyPage}>
        <h2>No items to checkout</h2>
        <p>Add items to your cart first.</p>
        <Link href="/shop" className={styles.shopBtn}>Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}><Link href="/cart">Cart</Link><ChevronRight size={14} /><span>Checkout</span></nav>
        <h1>Checkout</h1>

        <form onSubmit={handlePlaceOrder} className={styles.layout}>
          <div className={styles.formSection}>
            {/* Contact */}
            <div className={styles.section}>
              <h2>Contact Information</h2>
              <div className={styles.formGrid}>
                <div className="form-group"><label className="form-label">Full Name *</label><input className="form-input" required placeholder="Your full name" /></div>
                <div className="form-group"><label className="form-label">Email *</label><input className="form-input" type="email" required placeholder="you@email.com" /></div>
                <div className="form-group"><label className="form-label">Phone *</label><input className="form-input" type="tel" required placeholder="+880 1XXX-XXXXXX" /></div>
              </div>
            </div>

            {/* Shipping */}
            <div className={styles.section}>
              <h2><Truck size={20} /> Delivery Information</h2>
              <div className={styles.formGrid}>
                <div className={`form-group ${styles.fullWidth}`}><label className="form-label">Address *</label><input className="form-input" required placeholder="Street address, building, floor" /></div>
                <div className="form-group"><label className="form-label">City *</label><input className="form-input" required placeholder="City" defaultValue="Chittagong" /></div>
                <div className="form-group"><label className="form-label">Area *</label><input className="form-input" required placeholder="Area / Zone" /></div>
              </div>
              <div className={styles.shippingOptions}>
                <label className={styles.shippingOption}>
                  <input type="radio" name="shipping" defaultChecked />
                  <div><strong>Campus Pickup</strong><span>Free — Collect from EDU campus</span></div>
                </label>
                <label className={styles.shippingOption}>
                  <input type="radio" name="shipping" />
                  <div><strong>Home Delivery</strong><span>{formatPrice(SHIPPING_FEE)} — 2-3 business days</span></div>
                </label>
              </div>
            </div>

            {/* Payment */}
            <div className={styles.section}>
              <h2><CreditCard size={20} /> Payment Method</h2>
              <div className={styles.paymentOptions}>
                {[
                  { key: 'bkash', label: 'bKash', desc: 'Pay via bKash mobile banking' },
                  { key: 'nagad', label: 'Nagad', desc: 'Pay via Nagad mobile banking' },
                  { key: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive your order' },
                ].map(pm => (
                  <label key={pm.key} className={`${styles.paymentOption} ${paymentMethod === pm.key ? styles.paymentOptionActive : ''}`}>
                    <input type="radio" name="payment" value={pm.key} checked={paymentMethod === pm.key} onChange={() => setPaymentMethod(pm.key)} />
                    <div><strong>{pm.label}</strong><span>{pm.desc}</span></div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <h3>Order Summary</h3>
              <div className={styles.summaryItems}>
                {items.map(item => (
                  <div key={item.productId} className={styles.summaryItem}>
                    <div className={styles.summaryItemImage}>{item.name.charAt(0)}</div>
                    <div className={styles.summaryItemInfo}>
                      <p className={styles.summaryItemName}>{item.name}</p>
                      <p className={styles.summaryItemQty}>Qty: {item.quantity}</p>
                    </div>
                    <span className={styles.summaryItemPrice}>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className={styles.summaryDivider} />
              <div className={styles.summaryRow}><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className={styles.summaryRow}><span>Shipping</span><span>{shipping === 0 ? <span style={{ color: 'var(--success)' }}>FREE</span> : formatPrice(shipping)}</span></div>
              <div className={styles.summaryDivider} />
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}><span>Total</span><span>{formatPrice(total)}</span></div>
              <button type="submit" className={styles.placeOrderBtn}>
                <Lock size={16} /> Place Order — {formatPrice(total)}
              </button>
              <p className={styles.secureTxt}><Lock size={12} /> Your payment information is secure and encrypted</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
