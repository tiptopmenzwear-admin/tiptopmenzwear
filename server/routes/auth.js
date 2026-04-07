import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import supabase from '../utils/supabase.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, first_name, last_name, phone } = req.body;
    const { data: existing } = await supabase.from('users').select('id').eq('email', email).single();
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const password_hash = await bcrypt.hash(password, 12);
    const { data, error } = await supabase.from('users').insert([{
      email, password_hash, first_name, last_name, phone,
      provider: 'email', newsletter_subscribed: false,
      created_at: new Date().toISOString(), updated_at: new Date().toISOString()
    }]).select().single();
    if (error) throw error;

    const token = jwt.sign({ id: data.id, email: data.email, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    const { password_hash: _, ...userWithoutPassword } = data;
    res.status(201).json({ success: true, token, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase.from('users').select('*').eq('email', email).single();
    if (error || !data) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, data.password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: data.id, email: data.email, role: 'user' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    const { password_hash: _, ...userWithoutPassword } = data;
    res.json({ success: true, token, user: userWithoutPassword });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Admin login
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    // Admin credentials - in production store in DB
    if (email === 'tiptopmenzwear09@gmail.com' && password === 'TipTopAdmin@2025') {
      const token = jwt.sign({ email, role: 'admin', id: 'admin-1' }, process.env.JWT_SECRET, { expiresIn: '1d' });
      return res.json({ success: true, token, user: { email, role: 'admin', name: 'Admin' } });
    }
    res.status(401).json({ error: 'Invalid admin credentials' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
