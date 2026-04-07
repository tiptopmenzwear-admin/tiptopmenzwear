import React, { useState, useEffect } from 'react';
import { 
  Database as DbIcon, 
  HardDrive, 
  RefreshCw, 
  Download, 
  AlertTriangle,
  FileText,
  BarChart2
} from 'lucide-react';
import api from '../lib/api';
import toast from 'react-hot-toast';
import './Database.css';

const Database = () => {
  const [stats, setStats] = useState(null);
  const [storage, setStorage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [dbRes, storageRes] = await Promise.all([
        api.get('/admin/dashboard/stats'),
        api.get('/admin/storage/stats')
      ]);
      setStats(dbRes.data.data);
      setStorage(storageRes.data.data);
    } catch (err) {
      toast.error('Failed to fetch system data');
    } finally {
      setLoading(false);
    }
  };

  const usagePercent = 12; // Placeholder

  return (
    <div className="database-page">
      <div className="page-header">
        <div>
          <h1>System & Database</h1>
          <p>Monitor storage usage and database health</p>
        </div>
        <button className="btn btn-outline" onClick={fetchData}>
          <RefreshCw size={16} /> Refresh Stats
        </button>
      </div>

      <div className="db-stats-grid">
        <div className="card storage-card animate-fade">
          <div className="card-inner-header">
            <HardDrive size={24} className="icon-blue" />
            <h3>Storage Usage</h3>
          </div>
          <div className="storage-info">
            <div className="usage-meter">
              <div className="usage-progress" style={{ width: `${usagePercent}%` }}></div>
            </div>
            <div className="usage-labels">
              <span>{usagePercent}% Used</span>
              <span>1 GB Limit</span>
            </div>
          </div>
          <div className="storage-breakdown">
            <div className="breakdown-item">
              <span>Products Bucket</span>
              <strong>{(storage?.buckets?.find(b => b.name === 'products')?.id ? 'Active' : 'N/A')}</strong>
            </div>
            <div className="breakdown-item">
              <span>Users Bucket</span>
              <strong>Active</strong>
            </div>
          </div>
          {usagePercent > 80 && (
            <div className="usage-warning">
              <AlertTriangle size={16} />
              <span>Warning: Approaching storage limit!</span>
            </div>
          )}
        </div>

        <div className="card db-metrics-card animate-fade">
          <div className="card-inner-header">
            <BarChart2 size={24} className="icon-purple" />
            <h3>Database Statistics</h3>
          </div>
          <div className="metrics-grid">
            <div className="metric-item">
              <span className="metric-label">Total Products</span>
              <p className="metric-value">{stats?.totalProducts || 0}</p>
            </div>
            <div className="metric-item">
              <span className="metric-label">Total Users</span>
              <p className="metric-value">{stats?.totalUsers || 0}</p>
            </div>
            <div className="metric-item">
              <span className="metric-label">Total Orders</span>
              <p className="metric-value">{stats?.allOrders || 0}</p>
            </div>
            <div className="metric-item">
              <span className="metric-label">DB Status</span>
              <p className="metric-value status-ok">Healthy</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card export-card animate-fade">
        <div className="card-inner-header">
          <Download size={24} className="icon-green" />
          <h3>Data Export</h3>
        </div>
        <p className="export-desc">Download your business data in CSV format for offline analysis or backup.</p>
        <div className="export-btns">
          <button className="btn btn-outline">
            <FileText size={16} /> Export Orders (.csv)
          </button>
          <button className="btn btn-outline">
            <FileText size={16} /> Export Customers (.csv)
          </button>
          <button className="btn btn-outline">
            <FileText size={16} /> Export Inventory (.csv)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Database;
