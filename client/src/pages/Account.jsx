import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Package, MapPin, Heart, LogOut, Settings, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Account.css';

const Account = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  if (!user) {
    navigate('/account/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const tabs = [
    { id: 'orders', label: 'My Orders', icon: <Package size={18} /> },
    { id: 'profile', label: 'Profile Info', icon: <User size={18} /> },
    { id: 'address', label: 'Addresses', icon: <MapPin size={18} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="account-page page-enter">
      <div className="container">
        <div className="account-header">
          <div className="user-profile">
            <div className="user-avatar">
              {user.profile_image ? <img src={user.profile_image} alt={user.first_name} /> : <User size={40} />}
            </div>
            <div className="user-info">
              <h1>{user.first_name} {user.last_name}</h1>
              <p>{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-outline btn-sm logout-btn">
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="account-content">
          <aside className="account-sidebar">
            <nav className="account-nav">
              {tabs.map(tab => (
                <button 
                  key={tab.id} 
                  className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  <ChevronRight size={14} className="chevron" />
                </button>
              ))}
            </nav>
          </aside>

          <main className="account-main">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'orders' && (
                <div className="tab-pane">
                  <h2>Order History</h2>
                  <div className="empty-pane">
                    <Package size={48} strokeWidth={1} />
                    <p>You haven't placed any orders yet.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/collections')}>Start Shopping</button>
                  </div>
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="tab-pane">
                  <h2>Profile Information</h2>
                  <div className="profile-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input type="text" className="form-input" defaultValue={user.first_name} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input type="text" className="form-input" defaultValue={user.last_name} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input type="email" className="form-input" defaultValue={user.email} disabled />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input type="tel" className="form-input" defaultValue={user.phone || '+91 '} />
                    </div>
                    <button className="btn btn-primary" onClick={() => toast.success('Profile updated!')}>Update Profile</button>
                  </div>
                </div>
              )}

              {activeTab === 'address' && (
                <div className="tab-pane">
                  <div className=" pane-header">
                    <h2>Manage Addresses</h2>
                    <button className="btn btn-outline btn-sm">+ Add New</button>
                  </div>
                  <div className="empty-pane">
                    <MapPin size={48} strokeWidth={1} />
                    <p>No addresses saved yet.</p>
                  </div>
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div className="tab-pane">
                  <h2>My Wishlist</h2>
                  <div className="empty-pane">
                    <Heart size={48} strokeWidth={1} />
                    <p>Your wishlist is empty.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/collections')}>Explore Products</button>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="tab-pane">
                  <h2>Account Settings</h2>
                  <div className="settings-list">
                    <div className="setting-item">
                      <div className="setting-info">
                        <h3>Notifications</h3>
                        <p>Receive updates about orders and promotions</p>
                      </div>
                      <div className="toggle-switch active"></div>
                    </div>
                    <div className="setting-item">
                      <div className="setting-info">
                        <h3>Newsletter</h3>
                        <p>Stay updated with our latest collections</p>
                      </div>
                      <div className="toggle-switch"></div>
                    </div>
                    <div className="setting-item danger">
                      <div className="setting-info">
                        <h3>Delete Account</h3>
                        <p>Permanently remove your account and data</p>
                      </div>
                      <button className="btn-text">Request Deletion</button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Account;
