import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  ExternalLink
} from 'lucide-react';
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
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/dashboard/stats');
        setStats(data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartData = [
    { name: 'Jan', orders: 45, revenue: 45000 },
    { name: 'Feb', orders: 52, revenue: 58000 },
    { name: 'Mar', orders: 48, revenue: 51000 },
    { name: 'Apr', orders: 61, revenue: 68000 },
    { name: 'May', orders: 55, revenue: 62000 },
    { name: 'Jun', orders: 67, revenue: 84000 },
    { name: 'Jul', orders: 72, revenue: 95000 },
  ];

  const StatCard = ({ title, value, icon, trend, subValue, color }) => (
    <div className="card stat-card animate-fade">
      <div className="stat-card-header">
        <div className="stat-icon" style={{ color: color, background: `${color}15` }}>
          {icon}
        </div>
        {trend && (
          <div className={`stat-trend ${trend >= 0 ? 'up' : 'down'}`}>
            {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(trend)}%
          </div>
        )}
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
          <p>Real-time analytics & business overview</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline">
            <Clock size={16} /> Last 30 Days
          </button>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Refresh Data
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard 
          title="Total Orders" 
          value={stats?.totalOrders || 0} 
          icon={<ShoppingBag size={20} />} 
          trend={12.5}
          subValue="Current month"
          color="#6366f1"
        />
        <StatCard 
          title="Total Revenue" 
          value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} 
          icon={<TrendingUp size={20} />} 
          trend={8.2}
          subValue="Current month"
          color="#10b981"
        />
        <StatCard 
          title="Total Users" 
          value={stats?.totalUsers || 0} 
          icon={<Users size={20} />} 
          trend={5.1}
          subValue="Joined overall"
          color="#f59e0b"
        />
        <StatCard 
          title="Active Products" 
          value={stats?.totalProducts || 0} 
          icon={<Package size={20} />} 
          subValue="Live on shop"
          color="#ec4899"
        />
      </div>

      <div className="charts-grid">
        <div className="card chart-card-large animate-fade">
          <div className="chart-header">
            <h3>Revenue Growth</h3>
            <div className="chart-legend">
              <span className="dot revenue"></span> Revenue
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2d3748" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ background: '#1e293b', border: '1px solid #2d3748', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card chart-card-small animate-fade">
          <div className="chart-header">
            <h3>Order Trends</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2d3748" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ background: '#1e293b', border: '1px solid #2d3748', borderRadius: '8px' }}
                />
                <Bar dataKey="orders" fill="#818cf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="dashboard-bottom-grid">
        <div className="card table-card animate-fade">
          <div className="card-header-flex">
            <h3>Recent Orders</h3>
            <a href="/orders" className="view-more">View All <ExternalLink size={14} /></a>
          </div>
          <div className="recent-list">
            {stats?.allOrders > 0 ? (
              <p>Check orders page for details</p>
            ) : (
              <div className="empty-recent">
                <Clock size={32} />
                <p>No recent activity found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
