import express from 'express';
import supabase from '../utils/supabase.js';

const router = express.Router();

// GET all products with filters
router.get('/', async (req, res) => {
  try {
    if (!supabase) throw new Error('Supabase client not initialized');
    
    const { category, minPrice, maxPrice, sort, availability, search } = req.query;
    console.log('Fetching products with filters:', { category, sort, search });
    
    let query = supabase.from('products').select('*, product_variants(*, product_images(*))');

    if (category && category !== 'all') query = query.eq('category', category);
    if (availability === 'true') query = query.eq('availability', true);
    if (minPrice) query = query.gte('price', parseFloat(minPrice));
    if (maxPrice) query = query.lte('price', parseFloat(maxPrice));
    if (search) query = query.ilike('product_name', `%${search}%`);
    
    if (sort === 'price_asc') query = query.order('price', { ascending: true });
    else if (sort === 'price_desc') query = query.order('price', { ascending: false });
    else query = query.order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) {
      console.error('Database query error:', error);
      return res.status(500).json({ 
        success: false, 
        error: error.message, 
        details: error.details, 
        hint: error.hint,
        raw: JSON.stringify(error)
      });
    }
    res.json({ success: true, data });
  } catch (error) {
    console.error('Server error on GET /products:', error);
    res.status(500).json({ success: false, error: error.message, stack: error.stack });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    const { data, error } = await supabase.from('products')
      .select('*, product_variants(*, product_images(*))')
      .eq('id', req.params.id)
      .single();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, error: 'Product not found' });
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST create product (admin)
router.post('/', async (req, res) => {
  try {
    const { product_name, category, price, description, availability, variants } = req.body;
    
    // 1. Insert product
    const { data: product, error: pError } = await supabase.from('products')
      .insert([{ product_name, category, price, description, availability }])
      .select().single();
    
    if (pError) throw pError;

    // 2. Insert variants if any
    if (variants && variants.length > 0) {
      for (const v of variants) {
        const { data: variant, error: vError } = await supabase.from('product_variants')
          .insert([{ 
            product_id: product.id, 
            color: v.color, 
            size: v.size, 
            sku: v.sku, 
            stock: v.stock || 0 
          }])
          .select().single();
        
        if (vError) throw vError;

        // 3. Insert images if any for this variant
        if (v.images && v.images.length > 0) {
          const imagesToInsert = v.images.map((img, idx) => ({
            variant_id: variant.id,
            image_url: img.image_url,
            is_primary: idx === 0
          }));
          const { error: iError } = await supabase.from('product_images').insert(imagesToInsert);
          if (iError) throw iError;
        }
      }
    }

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT update product (admin)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { product_name, category, price, description, availability, variants } = req.body;

    // 1. Update main product
    const { error: pError } = await supabase.from('products')
      .update({ product_name, category, price, description, availability })
      .eq('id', id);
    
    if (pError) throw pError;

    // For simplicity in update, we could delete and re-insert variants or update them.
    // Let's implement a simple version that updates the product info.
    // Complex variant updates typically require more logic (checking existing IDs).

    res.json({ success: true, message: 'Product updated' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE product (admin)
router.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase.from('products').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
