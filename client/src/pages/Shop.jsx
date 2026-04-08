import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import api from '../lib/api';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const CATEGORIES = ['all', 'Shirts', 'Pants', 'T-Shirts', 'Jackets', 'Accessories'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

const Shop = () => {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: category || searchParams.get('category') || 'all',
    sort: searchParams.get('sort') || 'newest',
    minPrice: '',
    maxPrice: '',
    search: searchParams.get('search') || '',
  });

  useEffect(() => {
    setFilters(f => ({ ...f, category: category || 'all', search: searchParams.get('search') || '' }));
  }, [category, searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products', {
        params: {
          category: filters.category !== 'all' ? filters.category : undefined,
          sort: filters.sort,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice,
          search: filters.search
        }
      });
      setProducts(data.data || []);
    } catch (e) {
      console.error('Fetch error:', e);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const updateFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));
  const pageTitle = filters.category === 'all' ? 'All Products' : filters.category;

  return (
    <div className="shop page-enter">
      <div className="shop-header">
        <div className="container shop-header-inner">
          <div>
            <h1 className="section-title">{pageTitle}</h1>
            <p className="section-subtitle">{loading ? 'Searching...' : `${products.length} items found`}</p>
          </div>
          <div className="shop-controls">
            <div className="search-bar">
              <Search size={16} />
              <input
                type="text"
                placeholder="Find something..."
                value={filters.search}
                onChange={e => updateFilter('search', e.target.value)}
                className="search-bar-input"
              />
              {filters.search && <button onClick={() => updateFilter('search', '')}><X size={14} /></button>}
            </div>
            <select className="sort-select" value={filters.sort} onChange={e => updateFilter('sort', e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button className="filters-btn" onClick={() => setFiltersOpen(!filtersOpen)}>
              <SlidersHorizontal size={16} /> Filters
            </button>
          </div>
        </div>
      </div>

      <div className="container shop-layout">
        <aside className={`filters-sidebar ${filtersOpen ? 'open' : ''}`}>
          <div className="filters-header">
            <h3>Filters</h3>
            <button className="show-mobile" onClick={() => setFiltersOpen(false)}><X size={18} /></button>
          </div>

          <div className="filter-section">
            <h4 className="filter-title">Category</h4>
            <div className="filter-options">
              {CATEGORIES.map(cat => (
                <label key={cat} className={`filter-option ${filters.category === cat ? 'active' : ''}`}>
                  <input type="radio" name="category" value={cat} checked={filters.category === cat} onChange={() => updateFilter('category', cat)} />
                  {cat === 'all' ? 'All Fashion' : cat}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h4 className="filter-title">Price Range</h4>
            <div className="price-range">
              <input type="number" placeholder="Min ₹" value={filters.minPrice} onChange={e => updateFilter('minPrice', e.target.value)} className="form-input price-input" />
              <span>—</span>
              <input type="number" placeholder="Max ₹" value={filters.maxPrice} onChange={e => updateFilter('maxPrice', e.target.value)} className="form-input price-input" />
            </div>
          </div>

          <button className="btn btn-outline" style={{ width: '100%' }} onClick={() => setFilters({ category: 'all', sort: 'newest', minPrice: '', maxPrice: '', search: '' })}>
            Reset All
          </button>
        </aside>

        <div className="shop-products">
          <div className="category-tabs hide-mobile">
            {CATEGORIES.map(cat => (
              <button key={cat} className={`cat-tab ${filters.category === cat ? 'active' : ''}`} onClick={() => updateFilter('category', cat)}>
                {cat === 'all' ? 'All' : cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="products-grid">
              {[...Array(8)].map((_, i) => <div key={i} className="skeleton" style={{ height: 340, borderRadius: 12 }} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <span>🔍</span>
              <h3>No items matched</h3>
              <p>We couldn't find anything matching your current filters.</p>
              <button className="btn btn-primary" onClick={() => setFilters({ category: 'all', sort: 'newest', minPrice: '', maxPrice: '', search: '' })}>
                Clear All filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {products.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (i % 8) * 0.05 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
