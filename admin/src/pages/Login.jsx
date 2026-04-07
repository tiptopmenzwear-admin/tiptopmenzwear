import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Lock, Mail, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import toast from 'react-hot-toast';
import './Login.css';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/admin/login', data);
      login(res.data.user, res.data.token);
      toast.success('Welcome back to the command center! 🚀');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="auth-mesh-bg"></div>
      <div className="login-card animate-fade">
        <div className="login-header">
          <div className="login-icon">
            <ShieldCheck size={32} />
          </div>
          <h1>TipTopMenz Admin</h1>
          <p>Secure authentication required</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="login-form">
          <div className="form-group">
            <label className="form-label">Admin Email</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon" />
              <input 
                {...register('email', { required: 'Email is required' })}
                type="email" 
                className="form-input" 
                placeholder="admin@tiptopmenz.com"
              />
            </div>
            {errors.email && <span className="form-error">{errors.email.message}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon" />
              <input 
                {...register('password', { required: 'Password is required' })}
                type={showPassword ? 'text' : 'password'} 
                className="form-input" 
                placeholder="••••••••"
              />
              <button 
                type="button" 
                className="pass-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <span className="form-error">{errors.password.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
            {loading ? <span className="admin-spinner" /> : 'Access Dashboard'}
          </button>
        </form>

        <div className="login-footer">
          <p>© 2025 TipTopMenz Systems</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
