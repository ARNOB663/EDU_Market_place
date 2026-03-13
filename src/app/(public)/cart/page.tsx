'use client';

import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { SHIPPING_FEE, FREE_SHIPPING_THRESHOLD } from '@/lib/constants';
import styles from './cart.module.css';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, getSellerGroups, clearCart } = useCart();
  const subtotal = getSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const sellerGroups = getSellerGroups();

  if (items.length === 0) {
    return (
      <div className={styles.emptyPage}>
        <div className={styles.emptyContent}>
          <ShoppingBag size={64} strokeWidth={1} className={styles.emptyIcon} />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven&apos;t added any products yet. Start shopping to fill your cart!</p>
          <Link href="/shop" className={styles.shopBtn}>Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Shopping Cart</h1>
        <p className={styles.itemCount}>{items.length} item{items.length > 1 ? 's' : ''} in your cart</p>

        <div className={styles.layout}>
          <div className={styles.cartItems}>
            {sellerGroups.map(group => (
              <div key={group.sellerId} className={styles.sellerGroup}>
                <div className={styles.sellerHeader}>
                  <div className={styles.sellerAvatar}>{group.sellerName.charAt(0)}</div>
                  <span className={styles.sellerName}>{group.sellerName}</span>
                </div>
                {group.items.map(item => (
                  <div key={item.productId} className={styles.cartItem}>
                    <div className={styles.itemImage}>
                      <span>{item.name.charAt(0)}</span>
                    </div>
                    <div className={styles.itemInfo}>
                      <Link href={`/product/${item.productId}`} className={styles.itemName}>{item.name}</Link>
                      <p className={styles.itemPrice}>{formatPrice(item.price)}</p>
                    </div>
                    <div className={styles.quantityControl}>
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}><Minus size={14} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}><Plus size={14} /></button>
                    </div>
                    <p className={styles.itemTotal}>{formatPrice(item.price * item.quantity)}</p>
                    <button className={styles.removeBtn} onClick={() => removeItem(item.productId)}><Trash2 size={16} /></button>
                  </div>
                ))}
              </div>
            ))}
            <button className={styles.clearBtn} onClick={clearCart}>Clear Cart</button>
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <h3>Order Summary</h3>
              <div className={styles.summaryRow}><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className={styles.freeShipping}>FREE</span> : formatPrice(shipping)}</span>
              </div>
              {subtotal < FREE_SHIPPING_THRESHOLD && (
                <p className={styles.freeShippingNote}>Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping!</p>
              )}
              <div className={styles.summaryDivider} />
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}><span>Total</span><span>{formatPrice(total)}</span></div>
              <Link href="/checkout" className={styles.checkoutBtn}>
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
              <Link href="/shop" className={styles.continueBtn}>Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
