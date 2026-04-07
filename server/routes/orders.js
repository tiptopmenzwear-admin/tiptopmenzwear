import express from 'express';
import supabase from '../utils/supabase.js';
import { sendWhatsAppMessage } from '../utils/whatsapp.js';

const router = express.Router();

// Generate order ID
const generateOrderId = () => {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(10000 + Math.random() * 90000);
  return `TM-${date}-${random}`;
};

// GET all orders
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    let query = supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (status && status !== 'all') query = query.eq('status', status);
    if (search) query = query.ilike('order_id', `%${search}%`);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET single order
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('orders').select('*').eq('order_id', req.params.id).single();
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST create order
router.post('/', async (req, res) => {
  try {
    const orderId = generateOrderId();
    const orderData = {
      ...req.body,
      order_id: orderId,
      status: 'Pending',
      whatsapp_sent: false,
      order_date: new Date().toISOString(),
      created_at: new Date().toISOString()
    };
    const { data, error } = await supabase.from('orders').insert([orderData]).select().single();
    if (error) throw error;

    // Generate WhatsApp URL
    const whatsApp = sendWhatsAppMessage(data);

    res.status(201).json({ success: true, data, whatsappUrl: whatsApp.url });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT update order status
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const { data, error } = await supabase.from('orders').update({ status }).eq('order_id', req.params.id).select().single();
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET monthly stats
router.get('/stats/monthly', async (req, res) => {
  try {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const { data, error } = await supabase.from('orders').select('*').gte('created_at', startOfMonth.toISOString());
    if (error) throw error;
    const totalRevenue = data.reduce((sum, o) => sum + (o.total_amount || 0), 0);
    res.json({ success: true, data: { totalOrders: data.length, totalRevenue, orders: data } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
