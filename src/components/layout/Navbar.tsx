'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, X, ChevronDown, LogOut, Heart, Package, Store, Shield } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { NAV_LINKS, SITE_NAME } from '@/lib/constants';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getItemCount } = useCart();
  const { user, isAuthenticated, logout, switchRole, role } = useAuth();
  const cartCount = getItemCount();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <Store size={24} />
          </div>
          <span className={styles.logoText}>{SITE_NAME}</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className={styles.navLinks}>
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <Link href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className={styles.actions}>
          {/* Search Toggle */}
          <button
            className={styles.iconBtn}
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          {/* Cart */}
          <Link href="/cart" className={styles.iconBtn}>
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className={styles.cartBadge}>{cartCount}</span>
            )}
          </Link>

          {/* User / Auth */}
          {isAuthenticated ? (
            <div className={styles.userMenu}>
              <button
                className={styles.userBtn}
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <div className={styles.userAvatar}>
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <ChevronDown size={14} />
              </button>
              {userMenuOpen && (
                <>
                  <div className={styles.overlay} onClick={() => setUserMenuOpen(false)} />
                  <div className={styles.dropdown}>
                    <div className={styles.dropdownHeader}>
                      <p className={styles.dropdownName}>{user?.name}</p>
                      <p className={styles.dropdownEmail}>{user?.email}</p>
                    </div>
                    <div className={styles.dropdownDivider} />
                    {role === 'customer' && (
                      <>
                        <Link href="/dashboard" className={styles.dropdownItem} onClick={() => setUserMenuOpen(false)}>
                          <Package size={16} /> My Dashboard
                        </Link>
                        <Link href="/dashboard/orders" className={styles.dropdownItem} onClick={() => setUserMenuOpen(false)}>
                          <ShoppingCart size={16} /> My Orders
                        </Link>
                        <Link href="/dashboard/wishlist" className={styles.dropdownItem} onClick={() => setUserMenuOpen(false)}>
                          <Heart size={16} /> Wishlist
                        </Link>
                      </>
                    )}
                    {role === 'seller' && (
                      <>
                        <Link href="/seller" className={styles.dropdownItem} onClick={() => setUserMenuOpen(false)}>
                          <Store size={16} /> Seller Dashboard
                        </Link>
                        <Link href="/seller/products" className={styles.dropdownItem} onClick={() => setUserMenuOpen(false)}>
                          <Package size={16} /> My Products
                        </Link>
                      </>
                    )}
                    {role === 'admin' && (
                      <Link href="/admin" className={styles.dropdownItem} onClick={() => setUserMenuOpen(false)}>
                        <Shield size={16} /> Admin Panel
                      </Link>
                    )}
                    <div className={styles.dropdownDivider} />
                    <div className={styles.roleSwitcher}>
                      <p className={styles.roleSwitcherLabel}>Switch Role (Demo)</p>
                      <div className={styles.roleBtns}>
                        {(['customer', 'seller', 'admin'] as const).map(r => (
                          <button
                            key={r}
                            className={`${styles.roleBtn} ${role === r ? styles.roleBtnActive : ''}`}
                            onClick={() => { switchRole(r); setUserMenuOpen(false); }}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className={styles.dropdownDivider} />
                    <button
                      className={styles.dropdownItem}
                      onClick={() => { logout(); setUserMenuOpen(false); }}
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className={styles.authBtns}>
              <Link href="/login" className={styles.loginBtn}>Login</Link>
              <Link href="/register" className={styles.signupBtn}>Sign Up</Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className={`${styles.iconBtn} ${styles.mobileToggle}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Search Bar (expandable) */}
      {searchOpen && (
        <div className={styles.searchBar}>
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search products, categories, sellers..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className={styles.searchInput}
              autoFocus
            />
            <button type="submit" className={styles.searchSubmit}>Search</button>
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileLinks}>
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={styles.mobileLink}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {!isAuthenticated && (
            <div className={styles.mobileAuth}>
              <Link href="/login" className={styles.mobileLoginBtn} onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <Link href="/register" className={styles.mobileSignupBtn} onClick={() => setMobileMenuOpen(false)}>
                Sign Up
              </Link>
            </div>
          )}
          {/* Demo role switcher in mobile */}
          <div className={styles.mobileRoleSwitcher}>
            <p>Demo: Switch Role</p>
            <div className={styles.roleBtns}>
              {(['guest', 'customer', 'seller', 'admin'] as const).map(r => (
                <button
                  key={r}
                  className={`${styles.roleBtn} ${role === r ? styles.roleBtnActive : ''}`}
                  onClick={() => { switchRole(r === 'guest' ? 'guest' : r); setMobileMenuOpen(false); }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
