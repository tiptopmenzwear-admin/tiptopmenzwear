import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Truck, Shield, RefreshCw } from 'lucide-react';
import api from '../lib/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    { tagline: 'Premium Menswear', title: 'Dress Like a\nGentleman', subtitle: 'Curated collection of premium shirts, pants & accessories for the modern man.', cta: 'Shop Now', link: '/collections', bg: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' },
    { tagline: 'New Arrivals', title: 'Fresh Styles\nJust In', subtitle: 'Be the first to rock our latest drops — exclusive designs at unbeatable prices.', cta: 'Explore', link: '/collections', bg: 'linear-gradient(135deg, #c9a96e 0%, #8b6914 100%)' },
    { tagline: 'Best Sellers', title: 'Top-Rated\nFavorites', subtitle: 'Discover what other style-conscious men are loving this season.', cta: 'See Best Sellers', link: '/collections?sort=popular', bg: 'linear-gradient(135deg, #333 0%, #1a1a1a 100%)' },
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products?sort=newest');
        setFeaturedProducts((data.data || []).slice(0, 8));
      } catch (e) {
        console.error('Failed to fetch products', e);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
    const interval = setInterval(() => setHeroSlide(s => (s + 1) % heroSlides.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: <Truck size={24} />, title: 'Free Delivery', desc: 'On orders above ₹999' },
    { icon: <Shield size={24} />, title: 'Quality Assured', desc: '100% genuine products' },
    { icon: <RefreshCw size={24} />, title: 'Easy Returns', desc: '7-day hassle-free returns' },
    { icon: <Star size={24} />, title: 'Premium Quality', desc: 'Handpicked collections' },
  ];

  const categories = [
    { name: 'Shirts', link: '/collections/shirts', emoji: '👔', desc: 'Casual & formal shirts' },
    { name: 'Pants', link: '/collections/pants', emoji: '👖', desc: 'Chinos, trousers & more' },
    { name: 'All Products', link: '/collections', emoji: '🛍️', desc: 'Browse everything' },
  ];

  return (
    <div className="home page-enter">
      {/* Hero Section */}
      <section className="hero" style={{ background: heroSlides[heroSlide].bg }}>
        <div className="hero-content container">
          <motion.div
            key={heroSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-text"
          >
            <span className="hero-tagline">{heroSlides[heroSlide].tagline}</span>
            <h1 className="hero-title">{heroSlides[heroSlide].title}</h1>
            <p className="hero-subtitle">{heroSlides[heroSlide].subtitle}</p>
            <div className="hero-ctas">
              <Link to={heroSlides[heroSlide].link} className="btn btn-lg" style={{ background: 'white', color: '#1a1a1a' }}>
                {heroSlides[heroSlide].cta} <ArrowRight size={18} />
              </Link>
              <Link to="/pages/contact" className="btn btn-lg btn-outline" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="hero-dots">
          {heroSlides.map((_, i) => (
            <button key={i} className={`hero-dot ${i === heroSlide ? 'active' : ''}`} onClick={() => setHeroSlide(i)} />
          ))}
        </div>
      </section>

      {/* Features Bar */}
      <section className="features-bar">
        <div className="container features-grid">
          {features.map((f, i) => (
            <motion.div key={i} className="feature-item" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="feature-icon">{f.icon}</div>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="section container">
        <div className="section-header">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for</p>
        </div>
        <div className="categories-grid">
          {categories.map((cat, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Link to={cat.link} className="category-card">
                <div className="category-emoji">{cat.emoji}</div>
                <h3>{cat.name}</h3>
                <p>{cat.desc}</p>
                <span className="category-cta">Shop Now <ArrowRight size={14} /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" style={{ background: 'white' }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Handpicked premium menswear</p>
          </div>
          {loading ? (
            <div className="products-grid">
              {[...Array(8)].map((_, i) => <div key={i} className="skeleton" style={{ height: 340, borderRadius: 12 }} />)}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="products-grid">
              {featuredProducts.map((p, i) => (
                <motion.div key={p.id || i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.1 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0', border: '1px dashed #ddd', borderRadius: 12 }}>
              <p style={{ color: '#888' }}>No products found. Add some from the Admin panel!</p>
              <Link to="/collections" className="btn btn-outline btn-sm" style={{ marginTop: 16 }}>Browse All</Link>
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/collections" className="btn btn-primary btn-lg">
              View All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="whatsapp-cta">
        <div className="container whatsapp-cta-inner">
          <div>
            <h2>Need Help Choosing?</h2>
            <p>Chat with us directly on WhatsApp for personalized style advice!</p>
          </div>
          <a href="https://wa.me/919629199741?text=Hi TipTopMenz! I need help choosing an outfit." target="_blank" rel="noreferrer" className="btn btn-lg whatsapp-btn">
             Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
