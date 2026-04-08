import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const primaryVariant = product.product_variants?.[0];
  const primaryImage = primaryVariant?.product_images?.find(img => img.is_primary)?.image_url
    || primaryVariant?.product_images?.[0]?.image_url;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.availability) { toast.error('Product is out of stock'); return; }
    addToCart({
      product_id: product.id,
      product_name: product.product_name,
      variant_id: primaryVariant?.variant_id || primaryVariant?.id || 'default',
      color: primaryVariant?.color || 'Default',
      size: primaryVariant?.size || 'M',
      quantity: 1,
      unit_price: product.price,
      product_image: primaryImage,
    });
    toast.success('Added to cart! 🛍️');
  };

  const formattedPrice = `₹${(product.price || 0).toLocaleString('en-IN')}`;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image-wrap">
        {primaryImage ? (
          <img src={primaryImage} alt={product.product_name} className="product-image" loading="lazy" />
        ) : (
          <div className="product-image-placeholder">
            <span>{product.category?.[0] || '👔'}</span>
          </div>
        )}
        {!product.availability && <div className="out-of-stock-badge">Out of Stock</div>}
        <div className="product-overlay">
          <motion.button
            className="quick-add-btn"
            onClick={handleQuickAdd}
            whileTap={{ scale: 0.95 }}
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
            <span>Quick Add</span>
          </motion.button>
        </div>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.product_name}</h3>
        {product.product_variants && product.product_variants.length > 0 && (
          <div className="product-colors">
            {product.product_variants.slice(0, 5).map((v, i) => (
              <span key={i} className="color-dot" title={v.color} style={{ background: getColorHex(v.color) }} />
            ))}
            {product.product_variants.length > 5 && <span className="color-more">+{product.product_variants.length - 5}</span>}
          </div>
        )}
        <div className="product-footer">
          <span className="product-price">{formattedPrice}</span>
          <div className="product-rating">
            <Star size={12} fill="#f59e0b" color="#f59e0b" />
            <span>4.5</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

const getColorHex = (color) => {
  const map = { white: '#f5f5f5', black: '#1a1a1a', navy: '#1e3a5f', blue: '#3b82f6', grey: '#9ca3af', gray: '#9ca3af', red: '#ef4444', green: '#22c55e', yellow: '#eab308', brown: '#92400e', khaki: '#b5a35e', beige: '#f5f0e8', maroon: '#7f1d1d', purple: '#7c3aed', pink: '#ec4899', orange: '#f97316' };
  return map[color?.toLowerCase()] || '#c9a96e';
};

export default ProductCard;
