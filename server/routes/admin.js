import express from 'express';
import supabase from '../utils/supabase.js';

const router = express.Router();

// GET dashboard stats
router.get('/dashboard/stats', async (req, res) => {
  try {
    const [ordersRes, usersRes, productsRes] = await Promise.all([
      supabase.from('orders').select('*'),
      supabase.from('users').select('*'),
      supabase.from('products').select('*')
    ]);

    const allOrders = ordersRes.data || [];
    const totalUsers = usersRes.data || [];
    const totalProducts = productsRes.data || [];

    const totalRevenue = allOrders.reduce((s, o) => s + parseFloat(o.total_amount || 0), 0);
    const pendingOrders = allOrders.filter(o => o.status === 'Pending').length;

    res.json({
      success: true,
      data: {
        totalOrders: allOrders.length,
        totalRevenue,
        totalUsers: totalUsers.length,
        totalProducts: totalProducts.length,
        pending: pendingOrders,
        confirmed: allOrders.filter(o => o.status === 'Confirmed').length,
        shipped: allOrders.filter(o => o.status === 'Shipped').length,
        delivered: allOrders.filter(o => o.status === 'Delivered').length,
        cancelled: allOrders.filter(o => o.status === 'Cancelled').length,
        recentOrders: allOrders.slice(-5).reverse()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET storage stats
router.get('/storage/stats', async (req, res) => {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    res.json({ success: true, data: { buckets: buckets || [] } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
