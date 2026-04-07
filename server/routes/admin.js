import express from 'express';
import supabase from '../utils/supabase.js';

const router = express.Router();

// GET dashboard stats
router.get('/dashboard/stats', async (req, res) => {
  try {
    const startOfMonth = new Date();
    startOfMonth.setDate(1); startOfMonth.setHours(0, 0, 0, 0);

    const [ordersRes, usersRes, productsRes, monthOrdersRes] = await Promise.all([
      supabase.from('orders').select('total_amount, status'),
      supabase.from('users').select('id, created_at'),
      supabase.from('products').select('id, product_name, category'),
      supabase.from('orders').select('*').gte('created_at', startOfMonth.toISOString())
    ]);

    const allOrders = ordersRes.data || [];
    const monthOrders = monthOrdersRes.data || [];
    const totalRevenue = monthOrders.reduce((s, o) => s + (o.total_amount || 0), 0);
    const newUsers = (usersRes.data || []).filter(u => new Date(u.created_at) >= startOfMonth).length;

    res.json({
      success: true,
      data: {
        totalOrders: monthOrders.length,
        totalRevenue,
        totalUsers: (usersRes.data || []).length,
        newUsers,
        totalProducts: (productsRes.data || []).length,
        allOrders: allOrders.length,
        pending: allOrders.filter(o => o.status === 'Pending').length,
        confirmed: allOrders.filter(o => o.status === 'Confirmed').length,
        shipped: allOrders.filter(o => o.status === 'Shipped').length,
        delivered: allOrders.filter(o => o.status === 'Delivered').length,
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
