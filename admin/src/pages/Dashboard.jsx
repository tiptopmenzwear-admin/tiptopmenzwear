import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  Package,
  ArrowUpRight,
  Clock,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import api from '../lib/api';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/admin/dashboard/stats');
      setStats(data.data);
    } catch (err) {
      console.error('Stats fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Simple aggregation for chart until we have historical data API
  const getOrdersData = () => {
    if (!stats?.totalOrders) return [{ name: 'Today', orders: 0, revenue: 0 }];
    return [
      { name: 'Total', orders: stats.totalOrders, revenue: stats.totalRevenue }
    ];
  };

  const StatCard = ({ title, value, icon, subValue, color }) => (
    <div className="card stat-card animate-fade">
      <div className="stat-card-header">
        <div className="stat-icon" style={{ color: color, background: `${color}15` }}>
          {icon}
        </div>
      </div>
      <div className="stat-card-body">
        <p className="stat-title">{title}</p>
        <h2 className="stat-value">{loading ? '...' : value}</h2>
        <p className="stat-subvalue">{subValue}</p>
      </div>
    </div>
  );

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Control Center</h1>
          <p>Live business performance overview</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={fetchStats}>
            Refresh Real-time
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Orders" 
          value={stats?.totalOrders || 0} 
          icon={<ShoppingBag size={20} />} 
          subValue="All time orders"
          color="#6366f1"
        />
        <StatCard 
          title="Revenue" 
          value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} 
          icon={<TrendingUp size={20} />} 
          subValue="Gross lifetime sales"
          color="#10b981"
        />
        <StatCard 
          title="Customers" 
          value={stats?.totalUsers || 0} 
          icon={<Users size={20} />} 
          subValue="Registered users"
          color="#f59e0b"
        />
        <StatCard 
          title="Inventory" 
          value={stats?.totalProducts || 0} 
          icon={<Package size={20} />} 
          subValue="Active products"
          color="#ec4899"
        />
      </div>

      <div className="charts-grid">
        <div className="card chart-card-large animate-fade">
          <div className="chart-header">
            <h3>Sales Overview</h3>
          </div>
          <div className="chart-container">
            {stats?.totalOrders > 0 ? (
               <ResponsiveContainer width="100%" height={300}>
               <AreaChart data={getOrdersData()}>
                 <defs>
                   <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2d3748" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                 <Tooltip />
                 <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
               </AreaChart>
             </ResponsiveContainer>
            ) : (
              <div className="empty-chart">Start selling to see revenue charts</div>
            )}
          </div>
        </div>

        <div className="card chart-card-small animate-fade">
          <div className="chart-header">
            <h3>Recent Activity</h3>
            <Link to="/orders" className="view-more">All Orders <ExternalLink size={14} /></Link>
          </div>
          <div className="recent-list">
            {(stats?.recentOrders || []).length > 0 ? (
               stats.recentOrders.map(order => (
                 <div key={order.order_id} className="recent-item">
                    <div className="recent-info">
                      <strong>{order.customer_name}</strong>
                      <span>{order.order_id}</span>
                    </div>
                    <div className="recent-meta">
                      <strong>₹{order.total_amount?.toLocaleString()}</strong>
                      <span className={`status-badge ${order.status?.toLowerCase()}`}>{order.status}</span>
                    </div>
                 </div>
               ))
            ) : (
              <div className="empty-recent">
                <Clock size={32} />
                <p>No recent orders found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
