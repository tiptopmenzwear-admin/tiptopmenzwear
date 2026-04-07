import React, { useState } from 'react';
import { 
  User, 
  Lock, 
  Shield, 
  Bell, 
  Save,
  Monitor
} from 'lucide-react';
import toast from 'react-hot-toast';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Settings saved successfully');
    }, 1000);
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <div>
          <h1>Admin Settings</h1>
          <p>Configure your account and system preferences</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
          <Save size={18} /> {loading ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>

      <div className="settings-layout">
        <aside className="settings-sidebar">
          <button className={`settings-nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <User size={18} /> Profile Info
          </button>
          <button className={`settings-nav-item ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}>
            <Lock size={18} /> Security
          </button>
          <button className={`settings-nav-item ${activeTab === 'notifications' ? 'active' : ''}`} onClick={() => setActiveTab('notifications')}>
            <Bell size={18} /> Notifications
          </button>
          <button className={`settings-nav-item ${activeTab === 'system' ? 'active' : ''}`} onClick={() => setActiveTab('system')}>
            <Shield size={18} /> Permissions
          </button>
        </aside>

        <main className="settings-main">
          {activeTab === 'profile' && (
            <div className="card animate-fade">
              <h3>Admin Profile</h3>
              <div className="profile-upload">
                <div className="avatar-preview">AD</div>
                <button className="btn btn-outline btn-sm">Change Avatar</button>
              </div>
              <div className="settings-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-input" defaultValue="TipTopMenz Admin" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Admin Email</label>
                    <input type="email" className="form-input" defaultValue="tiptopmenzwear09@gmail.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Public WhatsApp Number</label>
                  <input type="text" className="form-input" defaultValue="9629199741" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card animate-fade">
              <h3>Security & Password</h3>
              <p className="settings-desc">Update your password regularly to keep your store secure.</p>
              <div className="settings-form">
                <div className="form-group">
                  <label className="form-label">Current Password</label>
                  <input type="password" className="form-input" placeholder="••••••••" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input type="password" className="form-input" placeholder="••••••••" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input type="password" className="form-input" placeholder="••••••••" />
                  </div>
                </div>
                <button className="btn btn-primary" onClick={() => toast.success('Password updated')}>Change Password</button>
              </div>

              <div className="divider-h"></div>
              
              <div className="login-sessions">
                <h4>Recent Login Activity</h4>
                <div className="session-item">
                  <Monitor size={16} />
                  <div className="session-info">
                    <p>Windows 11 · Chrome · Madurai, IN</p>
                    <span>Current Session · Active Now</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Settings;
