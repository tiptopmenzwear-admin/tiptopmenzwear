import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  ArrowRight,
  MessageCircle,
  X
} from 'lucide-react';
import api from '../lib/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchOrders();
    // Simulate real-time toast for new orders (for demo)
    const timer = setTimeout(() => {
      // toast.custom((t) => (
      //   <div className={`new-order-toast ${t.visible ? 'animate-enter' : 'animate-leave'}`}>
      //     <ShoppingBag size={20} />
          // <span>New Order Received: #TM-20250408-12345</span>
      //   </div>
      // ), { position: 'bottom-right' });
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get(`/orders?status=${filter}`);
      setOrders(data.data || []);
    } catch (err) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success(`Order status updated to ${status}`);
      fetchOrders();
    } catch (err) {
      toast.error('Update failed');
    }
  };

  const filteredOrders = orders.filter(o => o.order_id.includes(search));

  const StatusBadge = ({ status }) => {
    const map = {
      'Pending': 'status-pending',
      'Confirmed': 'status-confirmed',
      'Shipped': 'status-shipped',
      'Delivered': 'status-delivered',
      'Cancelled': 'status-cancelled'
    };
    return <span className={`badge-order ${map[status] || ''}`}>{status}</span>;
  };

  return (
    <div className="orders-page">
      <div className="page-header">
        <div>
          <h1>Order Management</h1>
          <p>Monitor and process customer orders</p>
        </div>
      </div>

      <div className="card orders-controls">
        <div className="search-wrap">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by Order ID (TM-YYYYMMDD-XXXXX)..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-tabs">
          {['all', 'Pending', 'Confirmed', 'Shipped', 'Delivered'].map(s => (
            <button 
              key={s} 
              className={`filter-tab ${filter === s ? 'active' : ''}`}
              onClick={() => { setFilter(s); fetchOrders(); }}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="orders-grid">
        {loading ? (
          <div className="loading-state">Loading orders...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="empty-orders">
            <ShoppingBag size={48} />
            <h2>No orders found</h2>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredOrders.map(order => (
            <div key={order.order_id} className={`card order-card ${expandedId === order.order_id ? 'expanded' : ''}`}>
              <div className="order-card-header" onClick={() => setExpandedId(expandedId === order.order_id ? null : order.order_id)}>
                <div className="order-main-info">
                  <div className="order-id-group">
                    <span className="order-id-label">ID</span>
                    <h3 className="order-id-val">{order.order_id}</h3>
                  </div>
                  <div className="customer-mini">
                    <span className="cust-name">{order.customer_name}</span>
                    <span className="cust-phone">{order.customer_phone}</span>
                  </div>
                </div>
                
                <div className="order-sub-info">
                  <div className="order-date-group">
                    <Clock size={14} />
                    <span>{new Date(order.order_date).toLocaleDateString()}</span>
                  </div>
                  <div className="order-amount">₹{order.total_amount.toLocaleString()}</div>
                  <StatusBadge status={order.status} />
                  <div className="expand-icon">
                    {expandedId === order.order_id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {expandedId === order.order_id && (
                  <motion.div 
                    className="order-details-expanded"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <div className="details-grid">
                      <div className="details-col">
                        <h4>Customer Contact</h4>
                        <div className="contact-info">
                          <p><Phone size={14} /> {order.customer_phone}</p>
                          <p><Mail size={14} /> {order.customer_email}</p>
                          <p><MapPin size={14} /> {order.shipping_address}</p>
                        </div>
                        <div className="order-actions">
                          <a href={`https://wa.me/91${order.customer_phone}`} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm wa-btn">
                            <MessageCircle size={14} /> Message WhatsApp
                          </a>
                        </div>
                      </div>

                      <div className="details-col items-col">
                        <h4>Order Items</h4>
                        <div className="order-items-list">
                          {order.items?.map((item, idx) => (
                            <div key={idx} className="order-item-mini">
                              <div className="item-thumb">
                                {item.product_image ? <img src={item.product_image} alt="" /> : <Package size={14} />}
                              </div>
                              <div className="item-info">
                                <p className="item-name">{item.product_name}</p>
                                <p className="item-meta">{item.color} / {item.size} x {item.quantity}</p>
                              </div>
                              <div className="item-price">₹{(item.unit_price * item.quantity).toLocaleString()}</div>
                            </div>
                          ))}
                        </div>
                        <div className="order-total-row">
                          <span>Total Amount</span>
                          <strong>₹{order.total_amount.toLocaleString()}</strong>
                        </div>
                      </div>

                      <div className="details-col status-col">
                        <h4>Update Status</h4>
                        <div className="status-selector-grid">
                          {['Confirmed', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                            <button 
                              key={s} 
                              className={`status-btn ${order.status === s ? 'active' : ''}`}
                              onClick={() => updateStatus(order.order_id, s)}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                        {order.notes && (
                          <div className="order-notes">
                            <h5>Notes:</h5>
                            <p>{order.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
