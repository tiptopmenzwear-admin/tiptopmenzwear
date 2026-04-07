import express from 'express';
import supabase from '../utils/supabase.js';

const router = express.Router();

// GET all users
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase.from('users').select('id, email, first_name, last_name, phone, profile_image, provider, newsletter_subscribed, created_at').order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET user profile
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('users').select('id, email, first_name, last_name, phone, profile_image, addresses, newsletter_subscribed, created_at').eq('id', req.params.id).single();
    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT update user
router.put('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('users').update({ ...req.body, updated_at: new Date().toISOString() }).eq('id', req.params.id).select().single();
    if (error) throw error;
    const { password_hash: _, ...userWithoutPassword } = data;
    res.json({ success: true, data: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
