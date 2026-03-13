'use client';

import { useState, useMemo } from 'react';
import { SlidersHorizontal, Grid3X3, List, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/sections/ProductCard';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import styles from './shop.module.css';

export default function ShopPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.tags.some(t => t.includes(q)));
    }
    if (category !== 'all') {
      result = result.filter(p => p.categorySlug === category);
    }
    result = result.filter(p => {
      const price = p.discountPrice || p.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });
    switch (sort) {
      case 'price-low': result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price)); break;
      case 'price-high': result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price)); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'popular': result.sort((a, b) => b.reviewCount - a.reviewCount); break;
      default: result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return result;
  }, [search, category, sort, priceRange]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.header}>
          <div>
            <h1>Shop All Products</h1>
            <p className={styles.resultCount}>{filtered.length} products found</p>
          </div>
        </div>

        <div className={styles.layout}>
          {/* Sidebar Filters */}
          <aside className={`${styles.sidebar} ${filtersOpen ? styles.sidebarOpen : ''}`}>
            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Search</h3>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="form-input"
              />
            </div>

            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Category</h3>
              <div className={styles.filterOptions}>
                <label className={styles.filterOption}>
                  <input type="radio" name="category" checked={category === 'all'} onChange={() => setCategory('all')} />
                  <span>All Categories</span>
                </label>
                {categories.map(cat => (
                  <label key={cat.id} className={styles.filterOption}>
                    <input type="radio" name="category" checked={category === cat.slug} onChange={() => setCategory(cat.slug)} />
                    <span>{cat.name} ({cat.productCount})</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Price Range</h3>
              <div className={styles.priceInputs}>
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0] || ''}
                  onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="form-input"
                />
                <span>—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1] || ''}
                  onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="form-input"
                />
              </div>
            </div>

            <button className={styles.clearBtn} onClick={() => { setSearch(''); setCategory('all'); setPriceRange([0, 5000]); }}>
              Clear Filters
            </button>
          </aside>

          {/* Main Content */}
          <div className={styles.main}>
            {/* Toolbar */}
            <div className={styles.toolbar}>
              <button className={styles.filterToggle} onClick={() => setFiltersOpen(!filtersOpen)}>
                <SlidersHorizontal size={18} /> Filters
              </button>
              <div className={styles.toolbarRight}>
                <div className={styles.sortSelect}>
                  <select value={sort} onChange={e => setSort(e.target.value)} className="form-select">
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="popular">Most Popular</option>
                  </select>
                </div>
                <div className={styles.viewToggle}>
                  <button className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`} onClick={() => setViewMode('grid')}><Grid3X3 size={18} /></button>
                  <button className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewBtnActive : ''}`} onClick={() => setViewMode('list')}><List size={18} /></button>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {filtered.length > 0 ? (
              <div className={viewMode === 'grid' ? styles.productGrid : styles.productList}>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className={styles.empty}>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
