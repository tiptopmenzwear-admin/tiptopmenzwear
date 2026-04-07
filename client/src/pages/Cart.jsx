import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) return (
    <div className="cart-empty page-enter">
      <div className="container cart-empty-inner">
        <ShoppingBag size={80} strokeWidth={1} />
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet. Start shopping!</p>
        <Link to="/collections" className="btn btn-primary btn-lg">Shop Now <ArrowRight size={18} /></Link>
      </div>
    </div>
  );

  return (
    <div className="cart-page page-enter">
      <div className="container">
        <h1 className="section-title" style={{ paddingTop: 90, marginBottom: 32 }}>Shopping Cart</h1>
        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.cartId}
                  className="cart-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  layout
                >
                  <div className="cart-item-image">
                    {item.product_image ? (
                      <img src={item.product_image} alt={item.product_name} />
                    ) : (
                      <div className="cart-item-placeholder">👔</div>
                    )}
                  </div>
                  <div className="cart-item-info">
                    <h3>{item.product_name}</h3>
                    <p className="cart-item-meta">
                      {item.color && <span>Color: {item.color}</span>}
                      {item.size && <span>Size: {item.size}</span>}
                    </p>
                    <p className="cart-item-price">₹{item.unit_price?.toLocaleString('en-IN')} each</p>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-selector">
                      <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}><Minus size={14} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}><Plus size={14} /></button>
                    </div>
                    <p className="cart-item-subtotal">₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}</p>
                    <button className="remove-btn" onClick={() => removeFromCart(item.cartId)} aria-label="Remove item"><Trash2 size={18} /></button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-rows">
              <div className="summary-row"><span>Items ({totalItems})</span><span>₹{totalAmount.toLocaleString('en-IN')}</span></div>
              <div className="summary-row"><span>Delivery</span><span className="text-success">Free</span></div>
              <div className="divider" />
              <div className="summary-row summary-total"><span>Total</span><span>₹{totalAmount.toLocaleString('en-IN')}</span></div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => navigate('/checkout')}>
              Proceed to Checkout <ArrowRight size={18} />
            </button>
            <Link to="/collections" className="btn btn-outline" style={{ width: '100%', marginTop: 12, justifyContent: 'center', display: 'flex' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
