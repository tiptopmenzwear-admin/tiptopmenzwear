import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon. 😊');
    e.target.reset();
  };

  return (
    <div className="contact-page page-enter">
      <div className="contact-hero">
        <div className="container">
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-subtitle">We'd love to hear from you. Our team is always here to help.</p>
        </div>
      </div>

      <div className="container contact-content">
        <div className="contact-grid">
          {/* Contact Form */}
          <div className="contact-form-card">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input type="text" className="form-input" placeholder="First Name" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input type="text" className="form-input" placeholder="Last Name" required />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" placeholder="your@email.com" required />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <select className="form-input">
                  <option>General Inquiry</option>
                  <option>Order Status</option>
                  <option>Returns & Exchanges</option>
                  <option>Bulk Orders</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input" rows={5} placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-lg contact-submit">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="contact-info-wrap">
            <div className="info-card">
              <div className="info-item">
                <div className="info-icon"><Phone size={20} /></div>
                <div className="info-text">
                  <h3>Call or WhatsApp</h3>
                  <p><a href="tel:9629199741">+91 9629199741</a></p>
                  <span>Mon-Sat, 10am to 8pm</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Mail size={20} /></div>
                <div className="info-text">
                  <h3>Email Support</h3>
                  <p><a href="mailto:tiptopmenzwear09@gmail.com">tiptopmenzwear09@gmail.com</a></p>
                  <span>We reply within 24 hours</span>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><MapPin size={20} /></div>
                <div className="info-text">
                  <h3>Visit our Store</h3>
                  <p>TipTopMenz Wear</p>
                  <a href="https://share.google/z1tIvvNg04xIkk1dR" target="_blank" rel="noreferrer" className="map-link">View on Google Maps</a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Clock size={20} /></div>
                <div className="info-text">
                  <h3>Business Hours</h3>
                  <p>Monday - Saturday: 10:00 AM - 9:00 PM</p>
                  <p>Sunday: 11:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <a href="https://wa.me/919629199741" target="_blank" rel="noreferrer" className="whatsapp-callout">
              <div className="whatsapp-icon"><MessageCircle size={24} /></div>
              <div className="whatsapp-text">
                <h3>Chat on WhatsApp</h3>
                <p>Get instant answers to your styling questions!</p>
              </div>
            </a>
          </div>
        </div>

        {/* Google Maps Integration */}
        <section className="map-section">
          <h2>Our Location</h2>
          <div className="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125345.5492476569!2d78.07767119726563!3d9.92520070000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c5824218e775%3A0xc63806a6c4b69325!2sMadurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1712498234567!5m2!1sen!2sin" 
              width="100%" 
              height="450" 
              style={{ border: 0, borderRadius: '12px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="TipTopMenz Location"
            ></iframe>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
