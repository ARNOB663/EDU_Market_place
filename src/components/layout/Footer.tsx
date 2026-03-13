import Link from 'next/link';
import { Mail, Phone, MapPin, Store, Facebook, Instagram, Twitter } from 'lucide-react';
import { SITE_NAME } from '@/lib/constants';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.brandLogo}>
              <div className={styles.logoIcon}>
                <Store size={22} />
              </div>
              <span className={styles.logoText}>{SITE_NAME}</span>
            </div>
            <p className={styles.brandDesc}>
              The official marketplace for East Delta University students and student-owned businesses. 
              Shop with confidence from verified student sellers.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Facebook"><Facebook size={18} /></a>
              <a href="#" className={styles.socialLink} aria-label="Instagram"><Instagram size={18} /></a>
              <a href="#" className={styles.socialLink} aria-label="Twitter"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Quick Links</h4>
            <ul className={styles.columnLinks}>
              <li><Link href="/shop">Shop All</Link></li>
              <li><Link href="/become-seller">Become a Seller</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Categories</h4>
            <ul className={styles.columnLinks}>
              <li><Link href="/category/clothing">Clothing</Link></li>
              <li><Link href="/category/handmade-crafts">Handmade Crafts</Link></li>
              <li><Link href="/category/food">Food</Link></li>
              <li><Link href="/category/electronics">Electronics</Link></li>
              <li><Link href="/category/books">Books</Link></li>
              <li><Link href="/category/accessories">Accessories</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Contact Us</h4>
            <ul className={styles.contactList}>
              <li>
                <MapPin size={16} />
                <span>East Delta University, Nandankanan, Chittagong</span>
              </li>
              <li>
                <Phone size={16} />
                <span>+880 1700-000000</span>
              </li>
              <li>
                <Mail size={16} />
                <span>marketplace@edu.bd</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved. A project by East Delta University students.
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
