import Link from 'next/link';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import styles from './success.module.css';

export default function OrderSuccessPage() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.icon}><CheckCircle size={64} /></div>
        <h1>Order Placed Successfully!</h1>
        <p className={styles.subtitle}>Thank you for your purchase. Your order has been confirmed.</p>
        <div className={styles.orderInfo}>
          <div className={styles.infoRow}><span>Order Number</span><strong>EDM-2025-006</strong></div>
          <div className={styles.infoRow}><span>Estimated Delivery</span><strong>3-5 Business Days</strong></div>
          <div className={styles.infoRow}><span>Payment</span><strong>Confirmed</strong></div>
        </div>
        <p className={styles.note}>We&apos;ve sent a confirmation email with your order details. You can track your order from your dashboard.</p>
        <div className={styles.actions}>
          <Link href="/dashboard/orders" className={styles.primaryBtn}><Package size={16} /> View My Orders</Link>
          <Link href="/shop" className={styles.secondaryBtn}>Continue Shopping <ArrowRight size={16} /></Link>
        </div>
      </div>
    </div>
  );
}
