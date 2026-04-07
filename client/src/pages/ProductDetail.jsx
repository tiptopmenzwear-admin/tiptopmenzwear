import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Share2, Star, ChevronLeft, ChevronRight, Check, MessageCircle } from 'lucide-react';
import api from '../lib/api';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImg, setSelectedImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        const p = data.data;
        setProduct(p);
        if (p.variants?.length) {
          setSelectedVariant(p.variants[0]);
          setSelectedSize(p.variants[0].size || '');
        }
      } catch {
        // Use demo
        setProduct(DEMO_PRODUCT);
        setSelectedVariant(DEMO_PRODUCT.variants[0]);
        setSelectedSize('M');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="product-detail page-enter">
      <div className="container pd-layout">
        <div className="skeleton" style={{ aspectRatio: '3/4', borderRadius: 12 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[200, 100, 60, 80, 120].map((w, i) => <div key={i} className="skeleton" style={{ height: 24, width: w }} />)}
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  const images = selectedVariant?.images || [];
  const currentImage = images[selectedImg];
  const uniqueColors = [...new Set((product.variants || []).map(v => v.color))];
  const uniqueSizes = [...new Set((product.variants || []).map(v => v.size).filter(Boolean))];

  const handleAddToCart = () => {
    if (!selectedSize && uniqueSizes.length > 0) { toast.error('Please select a size'); return; }
    addToCart({
      product_id: product.id,
      product_name: product.product_name,
      variant_id: selectedVariant?.variant_id || selectedVariant?.id || 'default',
      color: selectedVariant?.color || 'Default',
      size: selectedSize,
      quantity: qty,
      unit_price: product.price,
      product_image: currentImage?.image_url,
    });
    setAddedToCart(true);
    toast.success('Added to cart! 🛍️');
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const whatsappMsg = `Hi TipTopMenz! I'm interested in:\n*${product.product_name}*\nColor: ${selectedVariant?.color}, Size: ${selectedSize}, Qty: ${qty}\nPrice: ₹${product.price?.toLocaleString()}`;
  const whatsappUrl = `https://wa.me/919629199741?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <div className="product-detail page-enter">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/collections">Collections</Link> / <span>{product.product_name}</span>
        </nav>
        <div className="pd-layout">
          {/* Image Gallery */}
          <div className="pd-gallery">
            <div className="pd-thumbnails">
              {images.map((img, i) => (
                <button key={i} className={`pd-thumb ${i === selectedImg ? 'active' : ''}`} onClick={() => setSelectedImg(i)}>
                  <img src={img.image_url} alt={img.alt_text || `View ${i+1}`} />
                </button>
              ))}
            </div>
            <div className="pd-main-image">
              {currentImage?.image_url ? (
                <motion.img
                  key={selectedImg}
                  src={currentImage.image_url}
                  alt={product.product_name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="pd-main-img"
                />
              ) : (
                <div className="pd-placeholder">
                  <span>👔</span>
                  <p>Product Image</p>
                </div>
              )}
              {images.length > 1 && (
                <>
                  <button className="img-nav img-nav-prev" onClick={() => setSelectedImg(i => Math.max(0, i-1))}><ChevronLeft size={20} /></button>
                  <button className="img-nav img-nav-next" onClick={() => setSelectedImg(i => Math.min(images.length-1, i+1))}><ChevronRight size={20} /></button>
                </>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="pd-info">
            <p className="pd-category">{product.category}</p>
            <h1 className="pd-name">{product.product_name}</h1>
            <div className="pd-rating">
              {[1,2,3,4,5].map(s => <Star key={s} size={16} fill={s<=4 ? '#f59e0b' : 'none'} color="#f59e0b" />)}
              <span>4.5 (24 reviews)</span>
            </div>
            <p className="pd-price">₹{product.price?.toLocaleString('en-IN')}</p>

            {/* Color Selector */}
            {uniqueColors.length > 0 && (
              <div className="pd-option">
                <label className="pd-option-label">Color: <strong>{selectedVariant?.color}</strong></label>
                <div className="color-options">
                  {product.variants?.map((v, i) => (
                    <button
                      key={i}
                      className={`color-option ${selectedVariant === v ? 'active' : ''}`}
                      style={{ background: getColorHex(v.color) }}
                      title={v.color}
                      onClick={() => { setSelectedVariant(v); setSelectedImg(0); setSelectedSize(v.size || ''); }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {uniqueSizes.length > 0 && (
              <div className="pd-option">
                <label className="pd-option-label">Size: <strong>{selectedSize}</strong></label>
                <div className="size-options">
                  {['XS','S','M','L','XL','XXL'].filter(s => uniqueSizes.includes(s) || uniqueSizes.length === 0).map(s => (
                    <button key={s} className={`size-option ${selectedSize === s ? 'active' : ''}`} onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                  {!uniqueSizes.some(s => ['XS','S','M','L','XL','XXL'].includes(s)) && uniqueSizes.map(s => (
                    <button key={s} className={`size-option ${selectedSize === s ? 'active' : ''}`} onClick={() => setSelectedSize(s)}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="pd-option">
              <label className="pd-option-label">Quantity</label>
              <div className="qty-selector">
                <button onClick={() => setQty(q => Math.max(1, q-1))}>-</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q + 1)}>+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="pd-actions">
              <motion.button
                className={`btn btn-primary btn-lg pd-add-btn ${addedToCart ? 'added' : ''}`}
                onClick={handleAddToCart}
                disabled={!product.availability}
                whileTap={{ scale: 0.97 }}
              >
                {addedToCart ? <><Check size={18} /> Added!</> : <><ShoppingBag size={18} /> Add to Cart</>}
              </motion.button>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-lg whatsapp-order-btn">
                <MessageCircle size={18} /> Order via WhatsApp
              </a>
            </div>

            {/* Description */}
            {product.description && (
              <div className="pd-description">
                <h3>Description</h3>
                <p>{product.description}</p>
              </div>
            )}

            {/* Product Details */}
            <div className="pd-details-grid">
              <div className="pd-detail-item"><span>Category</span><strong>{product.category}</strong></div>
              <div className="pd-detail-item"><span>Availability</span><strong className={product.availability ? 'text-success' : 'text-error'}>{product.availability ? 'In Stock' : 'Out of Stock'}</strong></div>
              {selectedVariant?.sku && <div className="pd-detail-item"><span>SKU</span><strong>{selectedVariant.sku}</strong></div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const getColorHex = (color) => {
  const map = { white: '#f5f5f5', black: '#1a1a1a', navy: '#1e3a5f', blue: '#3b82f6', grey: '#9ca3af', gray: '#9ca3af', red: '#ef4444', green: '#22c55e', yellow: '#eab308', brown: '#92400e', khaki: '#b5a35e', beige: '#f5f0e8', maroon: '#7f1d1d', purple: '#7c3aed', pink: '#ec4899', orange: '#f97316' };
  return map[color?.toLowerCase()] || '#c9a96e';
};

const DEMO_PRODUCT = {
  id: 'demo-1', product_name: 'Premium Oxford Shirt', category: 'Shirts', price: 899,
  availability: true, description: 'A premium quality Oxford shirt crafted from high-grade cotton. Perfect for both casual and semi-formal occasions. Features a comfortable fit with breathable fabric.',
  variants: [
    { id: 'v1', color: 'White', size: 'M', sku: 'OX-WHT-M', images: [{ image_url: null, is_primary: true, alt_text: 'White Oxford' }] },
    { id: 'v2', color: 'Navy', size: 'L', sku: 'OX-NAV-L', images: [{ image_url: null, is_primary: true, alt_text: 'Navy Oxford' }] },
  ]
};

export default ProductDetail;
