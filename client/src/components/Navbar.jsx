import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/collections?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'All Products', path: '/collections' },
    { name: 'Shirts', path: '/collections/shirts' },
    { name: 'Pants', path: '/collections/pants' },
    { name: 'Contact', path: '/pages/contact' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-inner container">
          <Link to="/" className="navbar-logo">
            <span className="logo-tip">TipTop</span>
            <span className="logo-menz">Menz</span>
          </Link>

          <ul className="navbar-links hide-mobile">
            {navLinks.map(l => (
              <li key={l.name}>
                <Link to={l.path} className="navbar-link">{l.name}</Link>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <Search size={20} />
            </button>
            {user ? (
              <Link to="/account/profile" className="icon-btn" aria-label="Account">
                <User size={20} />
              </Link>
            ) : (
              <Link to="/account/login" className="icon-btn hide-mobile" aria-label="Login">
                <User size={20} />
              </Link>
            )}
            <Link to="/cart" className="icon-btn cart-btn" aria-label="Cart">
              <ShoppingBag size={20} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </Link>
            <button className="icon-btn show-mobile" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div className="search-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="search-modal" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
              <form onSubmit={handleSearch} className="search-form">
                <Search size={20} className="search-icon-inner" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="search-input"
                  autoFocus
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="icon-btn">
                  <X size={20} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)}>
            <motion.div className="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} onClick={e => e.stopPropagation()}>
              <div className="mobile-menu-header">
                <span className="mobile-logo"><span className="logo-tip">TipTop</span><span className="logo-menz">Menz</span></span>
                <button className="icon-btn" onClick={() => setMobileOpen(false)}><X size={22} /></button>
              </div>
              <ul className="mobile-links">
                {navLinks.map(l => (
                  <li key={l.name}>
                    <Link to={l.path} className="mobile-link" onClick={() => setMobileOpen(false)}>{l.name}</Link>
                  </li>
                ))}
                {user ? (
                  <>
                    <li><Link to="/account/profile" className="mobile-link" onClick={() => setMobileOpen(false)}>My Account</Link></li>
                    <li><button className="mobile-link" style={{background:'none',border:'none',width:'100%',textAlign:'left'}} onClick={() => { logout(); setMobileOpen(false); }}>Logout</button></li>
                  </>
                ) : (
                  <li><Link to="/account/login" className="mobile-link" onClick={() => setMobileOpen(false)}>Login / Register</Link></li>
                )}
              </ul>
              <div className="mobile-contact">
                <p>📞 9629199741</p>
                <p>📧 tiptopmenzwear09@gmail.com</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
