'use client';

import Link from 'next/link';
import { Star, ShoppingCart, Heart, BadgeCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, getDiscountPercentage } from '@/lib/utils';
import type { Product } from '@/data/products';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice! : product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: displayPrice,
      image: product.images[0],
      sellerId: product.seller.id,
      sellerName: product.seller.name,
    });
  };

  return (
    <Link href={`/product/${product.id}`} className={styles.card}>
      {/* Image */}
      <div className={styles.imageWrapper}>
        <div className={styles.imagePlaceholder}>
          <span>{product.name.charAt(0)}</span>
        </div>
        {hasDiscount && (
          <span className={styles.discountBadge}>
            -{getDiscountPercentage(product.price, product.discountPrice!)}%
          </span>
        )}
        <div className={styles.actions}>
          <button className={styles.actionBtn} onClick={handleAddToCart} title="Add to cart">
            <ShoppingCart size={16} />
          </button>
          <button className={styles.actionBtn} onClick={(e) => e.preventDefault()} title="Add to wishlist">
            <Heart size={16} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.seller}>
          <span className={styles.sellerName}>{product.seller.name}</span>
          {product.seller.verified && (
            <BadgeCheck size={14} className={styles.verifiedBadge} />
          )}
        </div>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.rating}>
          <Star size={14} fill="var(--accent)" stroke="var(--accent)" />
          <span className={styles.ratingValue}>{product.rating}</span>
          <span className={styles.reviewCount}>({product.reviewCount})</span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(displayPrice)}</span>
          {hasDiscount && (
            <span className={styles.originalPrice}>{formatPrice(product.price)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
