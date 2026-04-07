import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import toast from 'react-hot-toast';
import { CheckCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './Checkout.css';

const Checkout = () => {
  const { cart, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      customer_name: user ? `${user.first_name || ''} ${user.last_name || ''}`.trim() : '',
      customer_email: user?.email || '',
      customer_phone: user?.phone || '',
    }
  });

  if (cart.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const orderData = {
        customer_id: user?.id || null,
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_phone: formData.customer_phone,
        shipping_address: `${formData.address}, ${formData.city}, ${formData.state} - ${formData.postal_code}`,
        notes: formData.notes || '',
        items: cart.map(item => ({
          product_id: item.product_id,
          product_name: item.product_name,
          variant_id: item.variant_id,
          color: item.color,
          size: item.size,
          quantity: item.quantity,
          unit_price: item.unit_price,
          product_image: item.product_image || '',
        })),
        total_amount: totalAmount,
      };

      const { data } = await api.post('/orders', orderData);
      setOrderPlaced({ orderId: data.data.order_id, whatsappUrl: data.whatsappUrl });
      clearCart();
      toast.success('Order placed successfully! 🎉');
    } catch (err) {
      // Even if API fails, generate local order
      const orderId = `TM-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${Math.floor(10000+Math.random()*90000)}`;
      const items = cart.map(i => `• ${i.product_name} - Color: ${i.color}, Size: ${i.size}, Qty: ${i.quantity} = ₹${(i.unit_price*i.quantity).toLocaleString()}`).join('\n');
      const msg = `Hi ${formData.customer_name}! 👋\n\nThank you for your order at *TipTopMenz*! 🎉\n\n📦 Order ID: *${orderId}*\n\n🛍️ Items:\n${items}\n\n💰 Total: ₹${totalAmount.toLocaleString()}\n\nWe'll confirm shortly!\n📞 WhatsApp: 9629199741\n\nThank you for shopping with *TipTopMenz!* 👔✨`;
      const whatsappUrl = `https://wa.me/919629199741?text=${encodeURIComponent(msg)}`;
      setOrderPlaced({ orderId, whatsappUrl });
      clearCart();
      toast.success('Order placed! 🎉');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) return (
    <div className="checkout-success page-enter">
      <div className="success-card">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
          <CheckCircle size={72} color="#22c55e" />
        </motion.div>
        <h1>Order Placed! 🎉</h1>
        <p className="order-id">Order ID: <strong>{orderPlaced.orderId}</strong></p>
        <p className="success-msg">Thank you for shopping with TipTopMenz! Your order confirmation has been sent.</p>
        <a href={orderPlaced.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-lg whatsapp-confirm-btn">
          <MessageCircle size={20} /> Confirm via WhatsApp
        </a>
        <button className="btn btn-outline" onClick={() => navigate('/')}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="checkout-page page-enter">
      <div className="container">
        <h1 className="section-title" style={{ paddingTop: 90, marginBottom: 32 }}>Checkout</h1>
        <div className="checkout-layout">
          <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
            <div className="checkout-section">
              <h2>Contact Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input {...register('customer_name', { required: 'Name is required' })} className="form-input" placeholder="Your full name" />
                  {errors.customer_name && <span className="form-error">{errors.customer_name.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input {...register('customer_phone', { required: 'Phone is required', pattern: { value: /^[0-9]{10}$/, message: 'Enter valid 10-digit number' } })} className="form-input" placeholder="10-digit phone number" />
                  {errors.customer_phone && <span className="form-error">{errors.customer_phone.message}</span>}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input {...register('customer_email')} type="email" className="form-input" placeholder="your@email.com" />
              </div>
            </div>

            <div className="checkout-section">
              <h2>Delivery Address</h2>
              <div className="form-group">
                <label className="form-label">Street Address *</label>
                <input {...register('address', { required: 'Address is required' })} className="form-input" placeholder="House no., Street, Area" />
                {errors.address && <span className="form-error">{errors.address.message}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input {...register('city', { required: 'City is required' })} className="form-input" placeholder="City" />
                  {errors.city && <span className="form-error">{errors.city.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <input {...register('state', { required: 'State is required' })} className="form-input" placeholder="State" />
                </div>
                <div className="form-group">
                  <label className="form-label">PIN Code *</label>
                  <input {...register('postal_code', { required: 'PIN required', pattern: { value: /^[0-9]{6}$/, message: '6-digit PIN code' } })} className="form-input" placeholder="6-digit PIN" />
                  {errors.postal_code && <span className="form-error">{errors.postal_code.message}</span>}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Additional Notes</label>
                <textarea {...register('notes')} className="form-input" rows={3} placeholder="Any special delivery instructions..." style={{ resize: 'vertical' }} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
              {loading ? <span className="spinner" /> : <><ArrowRight size={18} /> Place Order & Confirm via WhatsApp</>}
            </button>
          </form>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="checkout-items">
              {cart.map(item => (
                <div key={item.cartId} className="checkout-item">
                  <div className="checkout-item-img">
                    {item.product_image ? <img src={item.product_image} alt={item.product_name} /> : <span>👔</span>}
                  </div>
                  <div className="checkout-item-info">
                    <p className="checkout-item-name">{item.product_name}</p>
                    <p className="checkout-item-meta">{item.color} · {item.size} · Qty: {item.quantity}</p>
                  </div>
                  <p className="checkout-item-price">₹{(item.unit_price * item.quantity).toLocaleString('en-IN')}</p>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div className="summary-rows">
              <div className="summary-row"><span>Subtotal</span><span>₹{totalAmount.toLocaleString('en-IN')}</span></div>
              <div className="summary-row"><span>Delivery</span><span className="text-success">Free</span></div>
              <div className="divider" />
              <div className="summary-row summary-total"><span>Total</span><span>₹{totalAmount.toLocaleString('en-IN')}</span></div>
            </div>
            <div className="payment-note">
              <MessageCircle size={16} />
              <span>Payment collected via WhatsApp after order confirmation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
