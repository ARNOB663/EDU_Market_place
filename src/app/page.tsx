'use client';

import Link from 'next/link';
import { Search, ArrowRight, ShoppingBag, BadgeCheck, Users, Truck, Shield, Star, ChevronRight, Shirt, Palette, UtensilsCrossed, Laptop, BookOpen, Watch } from 'lucide-react';
import ProductCard from '@/components/sections/ProductCard';
import { getFeaturedProducts } from '@/data/products';
import { categories } from '@/data/categories';
import { getVerifiedSellers } from '@/data/sellers';
import { formatPrice } from '@/lib/utils';
import styles from './home.module.css';
import { useState } from 'react';

const iconMap: Record<string, React.ReactNode> = {
  Shirt: <Shirt size={28} />,
  Palette: <Palette size={28} />,
  UtensilsCrossed: <UtensilsCrossed size={28} />,
  Laptop: <Laptop size={28} />,
  BookOpen: <BookOpen size={28} />,
  Watch: <Watch size={28} />,
};

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const featuredProducts = getFeaturedProducts();
  const verifiedSellers = getVerifiedSellers();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <div className={styles.home}>
      {/* ===== HERO SECTION ===== */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <BadgeCheck size={16} />
            East Delta University Official Marketplace
          </div>
          <h1 className={styles.heroTitle}>
            Discover Amazing Products from <span className={styles.heroHighlight}>Student Entrepreneurs</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Shop handmade crafts, fashion, food, electronics, and more — all from verified EDU student sellers.
            Support your campus community while finding great deals.
          </p>
          <form onSubmit={handleSearch} className={styles.heroSearch}>
            <Search size={20} className={styles.heroSearchIcon} />
            <input
              type="text"
              placeholder="Search for products, categories, or sellers..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={styles.heroSearchInput}
            />
            <button type="submit" className={styles.heroSearchBtn}>Search</button>
          </form>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>500+</span>
              <span className={styles.heroStatLabel}>Products</span>
            </div>
            <div className={styles.heroStatDivider} />
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>50+</span>
              <span className={styles.heroStatLabel}>Student Sellers</span>
            </div>
            <div className={styles.heroStatDivider} />
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>2,000+</span>
              <span className={styles.heroStatLabel}>Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED CATEGORIES ===== */}
      <section className={`${styles.section} ${styles.categoriesSection}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Shop by Category</h2>
              <p className={styles.sectionSubtitle}>Browse products across popular categories</p>
            </div>
            <Link href="/shop" className={styles.viewAllLink}>
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.categoryGrid}>
            {categories.map(cat => (
              <Link key={cat.id} href={`/category/${cat.slug}`} className={styles.categoryCard}>
                <div className={styles.categoryIcon}>
                  {iconMap[cat.icon] || <ShoppingBag size={28} />}
                </div>
                <h3 className={styles.categoryName}>{cat.name}</h3>
                <p className={styles.categoryCount}>{cat.productCount} products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Featured Products</h2>
              <p className={styles.sectionSubtitle}>Handpicked products from our best student sellers</p>
            </div>
            <Link href="/shop" className={styles.viewAllLink}>
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.productGrid}>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== VERIFIED SELLERS BANNER ===== */}
      <section className={styles.verifiedBanner}>
        <div className={styles.container}>
          <div className={styles.verifiedContent}>
            <div className={styles.verifiedText}>
              <div className={styles.verifiedBadgeIcon}>
                <BadgeCheck size={32} />
              </div>
              <h2>Verified East Delta Sellers</h2>
              <p>Every seller on our platform is verified as a current East Delta University student or alumni. Shop with confidence knowing you are supporting real student entrepreneurs.</p>
              <Link href="/become-seller" className={styles.verifiedBtn}>
                Become a Seller <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TOP SELLERS ===== */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <h2>Top Student Sellers</h2>
              <p className={styles.sectionSubtitle}>Meet the creative minds behind our products</p>
            </div>
          </div>
          <div className={styles.sellerGrid}>
            {verifiedSellers.map(seller => (
              <Link key={seller.id} href={`/store/${seller.slug}`} className={styles.sellerCard}>
                <div className={styles.sellerAvatar}>
                  <span>{seller.name.charAt(0)}</span>
                </div>
                <div className={styles.sellerInfo}>
                  <div className={styles.sellerNameRow}>
                    <h3>{seller.name}</h3>
                    <BadgeCheck size={16} className={styles.sellerVerified} />
                  </div>
                  <p className={styles.sellerDept}>{seller.department}</p>
                  <div className={styles.sellerMeta}>
                    <span className={styles.sellerRating}>
                      <Star size={14} fill="var(--accent)" stroke="var(--accent)" />
                      {seller.rating}
                    </span>
                    <span className={styles.sellerProducts}>{seller.productCount} products</span>
                  </div>
                </div>
                <ChevronRight size={18} className={styles.sellerArrow} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className={`${styles.section} ${styles.howSection}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <h2>How It Works</h2>
            <p className={styles.sectionSubtitle}>Getting started is easy — for both buyers and sellers</p>
          </div>
          <div className={styles.howGrid}>
            <div className={styles.howCard}>
              <div className={styles.howNumber}>1</div>
              <div className={styles.howIcon}><Search size={28} /></div>
              <h3>Browse & Discover</h3>
              <p>Explore products from verified EDU student sellers across multiple categories.</p>
            </div>
            <div className={styles.howCard}>
              <div className={styles.howNumber}>2</div>
              <div className={styles.howIcon}><ShoppingBag size={28} /></div>
              <h3>Add to Cart & Checkout</h3>
              <p>Add your favorite items to the cart and checkout with secure payment options.</p>
            </div>
            <div className={styles.howCard}>
              <div className={styles.howNumber}>3</div>
              <div className={styles.howIcon}><Truck size={28} /></div>
              <h3>Get Delivered</h3>
              <p>Receive your order via campus pickup or home delivery. Fast and reliable.</p>
            </div>
            <div className={styles.howCard}>
              <div className={styles.howNumber}>4</div>
              <div className={styles.howIcon}><Star size={28} /></div>
              <h3>Review & Support</h3>
              <p>Leave a review to help other buyers and support student entrepreneurs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROMOTIONAL BANNER ===== */}
      <section className={styles.promoBanner}>
        <div className={styles.container}>
          <div className={styles.promoContent}>
            <h2>🎓 Special Campus Deals</h2>
            <p>EDU students get free delivery on orders above ৳2,000. Use your university email to verify and unlock exclusive discounts!</p>
            <Link href="/register" className={styles.promoBtn}>
              Sign Up Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <h2>What Our Community Says</h2>
            <p className={styles.sectionSubtitle}>Hear from students who love shopping and selling on EDU Marketplace</p>
          </div>
          <div className={styles.testimonialGrid}>
            {[
              { name: 'Tanha Akter', role: 'CSE Student, EDU', text: 'I love buying handmade items from fellow students. The quality is amazing and it feels good to support campus businesses!', rating: 5 },
              { name: 'Rafiqul Islam', role: 'BBA Student, EDU', text: 'Started my clothing brand here as a freshman. The platform made it incredibly easy to reach customers both on and off campus.', rating: 5 },
              { name: 'Nusrat Jahan', role: 'External Customer', text: 'Found unique handcrafted gifts here that I couldn\'t find anywhere else. The verification badge gives me confidence in every purchase.', rating: 4 },
            ].map((t, i) => (
              <div key={i} className={styles.testimonialCard}>
                <div className={styles.testimonialStars}>
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={16} fill="var(--accent)" stroke="var(--accent)" />
                  ))}
                </div>
                <p className={styles.testimonialText}>&ldquo;{t.text}&rdquo;</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>{t.name.charAt(0)}</div>
                  <div>
                    <p className={styles.testimonialName}>{t.name}</p>
                    <p className={styles.testimonialRole}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST SECTION ===== */}
      <section className={`${styles.section} ${styles.trustSection}`}>
        <div className={styles.container}>
          <div className={styles.trustGrid}>
            <div className={styles.trustItem}>
              <Shield size={32} />
              <h4>Verified Sellers</h4>
              <p>All sellers verified as EDU students</p>
            </div>
            <div className={styles.trustItem}>
              <Truck size={32} />
              <h4>Campus Pickup</h4>
              <p>Free pickup from campus locations</p>
            </div>
            <div className={styles.trustItem}>
              <ShoppingBag size={32} />
              <h4>Secure Shopping</h4>
              <p>Safe and protected transactions</p>
            </div>
            <div className={styles.trustItem}>
              <Users size={32} />
              <h4>Community Driven</h4>
              <p>Supporting student entrepreneurs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
