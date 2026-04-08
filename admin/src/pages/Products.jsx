import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Eye, 
  X, 
  Upload,
  Image as ImageIcon,
  Check
} from 'lucide-react';
import api from '../lib/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    product_name: '',
    category: 'Shirts',
    price: '',
    description: '',
    availability: true,
    variants: [{ id: Date.now(), color: '', size: '', sku: '', stock: 0, images: [] }]
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data.data || []);
    } catch (err) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetchProducts();
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  const handleAddVariant = () => {
    setFormData({
      ...formData,
      variants: [...formData.variants, { id: Date.now(), color: '', size: '', sku: '', stock: 0, images: [] }]
    });
  };

  const handleRemoveVariant = (id) => {
    setFormData({
      ...formData,
      variants: formData.variants.filter(v => v.id !== id)
    });
  };

  const handleVariantChange = (id, field, value) => {
    setFormData({
      ...formData,
      variants: formData.variants.map(v => v.id === id ? { ...v, [field]: value } : v)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, formData);
        toast.success('Product updated');
      } else {
        await api.post('/products', formData);
        toast.success('Product created');
      }
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      toast.error('Submit failed');
    }
  };

  return (
    <div className="products-page">
      <div className="page-header">
        <div>
          <h1>Inventory</h1>
          <p>Manage your product catalog and stock</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditingProduct(null); setShowModal(true); }}>
          <Plus size={18} /> Add New Product
        </button>
      </div>

      <div className="card filters-bar">
        <div className="search-wrap">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by name or SKU..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <select className="form-input">
            <option value="all">All Categories</option>
            <option value="Shirts">Shirts</option>
            <option value="Pants">Pants</option>
          </select>
          <button className="btn btn-outline">
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      <div className="products-list">
        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : (
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Variants</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.filter(p => p.product_name.toLowerCase().includes(search.toLowerCase())).map(product => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-cell">
                        <div className="product-img">
                          {product.product_variants?.[0]?.product_images?.[0]?.image_url ? 
                            <img src={product.product_variants[0].product_images[0].image_url} alt="" /> :
                            <ImageIcon size={20} />
                          }
                        </div>
                        <div className="product-meta">
                          <span className="product-name">{product.product_name}</span>
                          <span className="product-sku">{product.product_variants?.[0]?.sku || 'No SKU'}</span>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge badge-gray">{product.category}</span></td>
                    <td>₹{product.price.toLocaleString()}</td>
                    <td>{product.product_variants?.length || 0} variants</td>
                    <td>
                      <span className={`status-dot ${product.availability ? 'active' : 'inactive'}`}></span>
                      {product.availability ? 'In Stock' : 'Out of Stock'}
                    </td>
                    <td>
                      <div className="action-btns">
                        <button className="icon-btn edit" onClick={() => { setEditingProduct(product); setFormData(product); setShowModal(true); }}>
                          <Edit2 size={16} />
                        </button>
                        <button className="icon-btn delete" onClick={() => handleDelete(product.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal for Add/Edit */}
      <AnimatePresence>
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <motion.div 
              className="modal-content" 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
                <button className="close-btn" onClick={() => setShowModal(false)}><X size={24} /></button>
              </div>

              <form onSubmit={handleSubmit} className="product-form">
                <div className="form-main-grid">
                  <div className="form-group">
                    <label className="form-label">Product Name</label>
                    <input 
                      type="text" 
                      id="product_name"
                      name="product_name"
                      className="form-input" 
                      required 
                      value={formData.product_name}
                      onChange={e => setFormData({...formData, product_name: e.target.value})}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <select 
                        id="category"
                        name="category"
                        className="form-input"
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value})}
                      >
                        <option value="Shirts">Shirts</option>
                        <option value="Pants">Pants</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Base Price (₹)</label>
                      <input 
                        type="number" 
                        id="price"
                        name="price"
                        className="form-input" 
                        required 
                        value={formData.price}
                        onChange={e => setFormData({...formData, price: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea 
                    id="description"
                    name="description"
                    className="form-input" 
                    rows={3}
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>

                <div className="variants-section">
                  <div className="section-header-flex">
                    <h3>Variants (Colors & Sizes)</h3>
                    <button type="button" className="btn btn-outline btn-sm" onClick={handleAddVariant}>
                      <Plus size={14} /> Add Variant
                    </button>
                  </div>

                  <div className="variants-list">
                    {formData.variants.map((variant, index) => (
                      <div key={variant.id} className="variant-card">
                        <div className="variant-row">
                          <input 
                            id={`color-${index}`}
                            name={`color-${index}`}
                            placeholder="Color" 
                            className="form-input"
                            value={variant.color}
                            onChange={e => handleVariantChange(variant.id, 'color', e.target.value)}
                          />
                          <input 
                            id={`size-${index}`}
                            name={`size-${index}`}
                            placeholder="Size" 
                            className="form-input"
                            value={variant.size}
                            onChange={e => handleVariantChange(variant.id, 'size', e.target.value)}
                          />
                          <input 
                            id={`sku-${index}`}
                            name={`sku-${index}`}
                            placeholder="SKU" 
                            className="form-input"
                            value={variant.sku}
                            onChange={e => handleVariantChange(variant.id, 'sku', e.target.value)}
                          />
                          <input 
                            type="number" 
                            id={`stock-${index}`}
                            name={`stock-${index}`}
                            placeholder="Stock" 
                            className="form-input"
                            value={variant.stock}
                            onChange={e => handleVariantChange(variant.id, 'stock', e.target.value)}
                          />
                          {formData.variants.length > 1 && (
                            <button type="button" className="icon-btn delete" onClick={() => handleRemoveVariant(variant.id)}>
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                        <div className="variant-images">
                           <div className="image-upload-box">
                             <Upload size={16} />
                             <span>Upload Images</span>
                           </div>
                           {/* Placeholder for uploaded images */}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">{editingProduct ? 'Save Changes' : 'Create Product'}</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
