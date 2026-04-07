import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Send, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribing(true);
    await new Promise(r => setTimeout(r, 1000)); // Simulate API call
    toast.success('🎉 Subscribed successfully!');
    setEmail('');
    setSubscribing(false);
  };

  return (
    <footer className="footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span>TipTop</span><span className="logo-menz">Menz</span>
          </Link>
          <p className="footer-tagline">Premium menswear crafted for the modern gentleman. Style, quality, and comfort — all in one place.</p>
          <div className="footer-social">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-link" aria-label="Twitter"><Twitter size={18} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/"><ChevronRight size={14} />Home</Link></li>
            <li><Link to="/collections"><ChevronRight size={14} />All Products</Link></li>
            <li><Link to="/collections/shirts"><ChevronRight size={14} />Shirts</Link></li>
            <li><Link to="/collections/pants"><ChevronRight size={14} />Pants</Link></li>
            <li><Link to="/pages/contact"><ChevronRight size={14} />Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact Us</h4>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <Phone size={16} />
              <div>
                <p><a href="tel:9629199741">9629199741</a></p>
                <span>WhatsApp Available</span>
              </div>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} />
              <div>
                <p><a href="mailto:tiptopmenzwear09@gmail.com">tiptopmenzwear09@gmail.com</a></p>
              </div>
            </div>
            <div className="footer-contact-item">
              <MapPin size={16} />
              <div>
                <a href="https://share.google/z1tIvvNg04xIkk1dR" target="_blank" rel="noreferrer">
                  <p>Get Directions</p>
                  <span>View on Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Newsletter</h4>
          <p className="newsletter-desc">Get exclusive offers and style tips directly in your inbox.</p>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
            <input
              type="email" value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-btn" disabled={subscribing}>
              {subscribing ? <span className="spinner" /> : <Send size={16} />}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2025 TipTopMenz. All rights reserved.</p>
          <p>Made with ❤️ for premium menswear</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
