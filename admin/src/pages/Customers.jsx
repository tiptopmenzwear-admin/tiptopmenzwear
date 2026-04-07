import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Mail, 
  Phone, 
  Calendar, 
  ShoppingBag,
  TrendingUp,
  Filter
} from 'lucide-react';
import api from '../lib/api';
import toast from 'react-hot-toast';
import './Customers.css';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const { data } = await api.get('/users');
      setCustomers(data.data || []);
    } catch (err) {
      toast.error('Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(c => 
    `${c.first_name} ${c.last_name || ''} ${c.email} ${c.phone || ''}`
    .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="customers-page">
      <div className="page-header">
        <div>
          <h1>Customer Base</h1>
          <p>View and manage registered users</p>
        </div>
      </div>

      <div className="card filters-bar">
        <div className="search-wrap">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by name, email or phone..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <button className="btn btn-outline">
            <Filter size={16} /> Filter
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading customer data...</div>
      ) : (
        <div className="customers-grid">
          {filteredCustomers.map(customer => (
            <div key={customer.id} className="card customer-card animate-fade">
              <div className="customer-card-header">
                <div className="customer-avatar">
                   {customer.profile_image ? 
                    <img src={customer.profile_image} alt="" /> : 
                    <span>{customer.first_name[0]}{customer.last_name?.[0] || ''}</span>
                   }
                </div>
                <div className="customer-status">
                  {customer.newsletter_subscribed && <span className="newsletter-badge">Subscribed</span>}
                </div>
              </div>
              
              <div className="customer-card-body">
                <h3 className="customer-name">{customer.first_name} {customer.last_name}</h3>
                <div className="customer-contact">
                  <p><Mail size={14} /> {customer.email}</p>
                  <p><Phone size={14} /> {customer.phone || 'N/A'}</p>
                </div>
                
                <div className="customer-stats">
                  <div className="cust-stat">
                    <span>Joined</span>
                    <p><Calendar size={12} /> {new Date(customer.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="cust-stat">
                    <span>Provider</span>
                    <p className="provider-val">{customer.provider}</p>
                  </div>
                </div>
              </div>
              
              <div className="customer-card-footer">
                <button className="btn btn-outline btn-sm full-width">View full profile</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Customers;
