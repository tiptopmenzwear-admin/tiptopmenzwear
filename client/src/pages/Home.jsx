import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Truck, Shield, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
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
        setFeaturedProducts(DEMO_PRODUCTS.slice(0, 8));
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
          <div className="hero-visual">
            <div className="hero-badge">
              <Star size={20} fill="currentColor" />
              <span>Premium Quality</span>
            </div>
          </div>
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
          ) : (
            <div className="products-grid">
              {featuredProducts.map((p, i) => (
                <motion.div key={p.id || i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.1 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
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
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

// Demo products for when API is not available
const DEMO_PRODUCTS = Array.from({ length: 8 }, (_, i) => ({
  id: `demo-${i}`,
  product_name: ['Premium Oxford Shirt', 'Classic Chino Pants', 'Slim Fit Polo', 'Formal Trousers', 'Linen Shirt', 'Denim Jeans', 'Striped T-Shirt', 'Cargo Pants'][i],
  category: i % 2 === 0 ? 'Shirts' : 'Pants',
  price: [899, 1299, 699, 1499, 799, 1199, 599, 1099][i],
  availability: true,
  variants: [{ color: ['White', 'Navy', 'Black', 'Grey', 'Blue', 'Dark Blue', 'Green', 'Khaki'][i], images: [{ image_url: null, is_primary: true }] }],
}));

export default Home;
