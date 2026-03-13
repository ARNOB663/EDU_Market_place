'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Star, ShoppingCart, Heart, BadgeCheck, Minus, Plus, Truck, Shield, RotateCcw, ChevronRight } from 'lucide-react';
import { getProductById, products } from '@/data/products';
import { getReviewsByProduct } from '@/data/reviews';
import { useCart } from '@/context/CartContext';
import { formatPrice, getDiscountPercentage, formatDate } from '@/lib/utils';
import ProductCard from '@/components/sections/ProductCard';
import styles from './product.module.css';

export default function ProductDetailPage() {
  const params = useParams();
  const product = getProductById(params.id as string);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h1>Product Not Found</h1>
        <p>The product you are looking for does not exist.</p>
        <Link href="/shop" className={styles.backBtn}>Back to Shop</Link>
      </div>
    );
  }

  const reviews = getReviewsByProduct(product.id);
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice! : product.price;
  const relatedProducts = products.filter(p => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: displayPrice,
      image: product.images[0],
      sellerId: product.seller.id,
      sellerName: product.seller.name,
    }, quantity);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <Link href="/shop">Shop</Link>
          <ChevronRight size={14} />
          <Link href={`/category/${product.categorySlug}`}>{product.category}</Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </nav>

        {/* Product Main */}
        <div className={styles.productMain}>
          {/* Image Gallery */}
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <div className={styles.imagePlaceholder}>
                <span>{product.name.charAt(0)}</span>
              </div>
              {hasDiscount && (
                <span className={styles.discountBadge}>-{getDiscountPercentage(product.price, product.discountPrice!)}%</span>
              )}
            </div>
            <div className={styles.thumbs}>
              {product.images.map((_, i) => (
                <div key={i} className={`${styles.thumb} ${i === 0 ? styles.thumbActive : ''}`}>
                  <div className={styles.thumbPlaceholder}>{product.name.charAt(0)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className={styles.info}>
            <div className={styles.sellerRow}>
              <Link href={`/store/${product.seller.slug}`} className={styles.sellerLink}>
                <div className={styles.sellerAvatar}>{product.seller.name.charAt(0)}</div>
                <span>{product.seller.name}</span>
                {product.seller.verified && <BadgeCheck size={16} className={styles.verified} />}
              </Link>
            </div>

            <h1 className={styles.productName}>{product.name}</h1>

            <div className={styles.ratingRow}>
              <div className={styles.stars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'var(--accent)' : 'none'} stroke="var(--accent)" />
                ))}
              </div>
              <span className={styles.ratingText}>{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className={styles.priceSection}>
              <span className={styles.currentPrice}>{formatPrice(displayPrice)}</span>
              {hasDiscount && (
                <>
                  <span className={styles.originalPrice}>{formatPrice(product.price)}</span>
                  <span className={styles.saveBadge}>Save {getDiscountPercentage(product.price, product.discountPrice!)}%</span>
                </>
              )}
            </div>

            <p className={styles.stockStatus} style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--error)' }}>
              {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
            </p>

            <p className={styles.description}>{product.description}</p>

            {/* Quantity & Actions */}
            <div className={styles.quantityRow}>
              <div className={styles.quantityControl}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}><Plus size={16} /></button>
              </div>
              <button className={styles.addToCartBtn} onClick={handleAddToCart} disabled={product.stock === 0}>
                <ShoppingCart size={18} /> Add to Cart
              </button>
              <button className={styles.wishlistBtn}><Heart size={18} /></button>
            </div>

            <Link href="/checkout" className={styles.buyNowBtn} onClick={handleAddToCart}>Buy Now</Link>

            {/* Trust Badges */}
            <div className={styles.trustBadges}>
              <div className={styles.trustBadge}><Truck size={16} /> Free delivery on orders over ৳2,000</div>
              <div className={styles.trustBadge}><Shield size={16} /> Verified student seller</div>
              <div className={styles.trustBadge}><RotateCcw size={16} /> Easy returns within 7 days</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <div className={styles.tabButtons}>
            {(['description', 'specs', 'reviews'] as const).map(tab => (
              <button key={tab} className={`${styles.tabBtn} ${activeTab === tab ? styles.tabBtnActive : ''}`} onClick={() => setActiveTab(tab)}>
                {tab === 'description' ? 'Description' : tab === 'specs' ? 'Specifications' : `Reviews (${reviews.length})`}
              </button>
            ))}
          </div>
          <div className={styles.tabContent}>
            {activeTab === 'description' && <div className={styles.descContent}><p>{product.description}</p></div>}
            {activeTab === 'specs' && product.specifications && (
              <table className={styles.specTable}>
                <tbody>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <tr key={key}><td className={styles.specKey}>{key}</td><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
            {activeTab === 'reviews' && (
              <div className={styles.reviewList}>
                {reviews.length > 0 ? reviews.map(review => (
                  <div key={review.id} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAvatar}>{review.customerName.charAt(0)}</div>
                      <div>
                        <p className={styles.reviewName}>{review.customerName}</p>
                        <p className={styles.reviewDate}>{formatDate(review.createdAt)}</p>
                      </div>
                      <div className={styles.reviewStars}>
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} size={14} fill="var(--accent)" stroke="var(--accent)" />
                        ))}
                      </div>
                    </div>
                    <p className={styles.reviewText}>{review.comment}</p>
                  </div>
                )) : <p className={styles.noReviews}>No reviews yet. Be the first to review this product!</p>}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className={styles.related}>
            <h2>Related Products</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
