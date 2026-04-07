import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import toast from 'react-hot-toast';
import './Auth.css';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { email: data.email, password: data.password, first_name: data.first_name, last_name: data.last_name || '', phone: data.phone || '' });
      login(res.data.user, res.data.token);
      toast.success(`Welcome to TipTopMenz, ${data.first_name}! 🎉`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page page-enter">
      <div className="auth-card">
        <div className="auth-logo">
          <span>TipTop</span><span className="logo-menz">Menz</span>
        </div>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join TipTopMenz for exclusive offers</p>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <div className="form-row-auth">
            <div className="form-group">
              <label className="form-label">First Name *</label>
              <input {...register('first_name', { required: 'First name required' })} className="form-input" placeholder="First name" />
              {errors.first_name && <span className="form-error">{errors.first_name.message}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Last Name</label>
              <input {...register('last_name')} className="form-input" placeholder="Last name" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input {...register('email', { required: 'Email is required', pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email' } })}
              type="email" className="form-input" placeholder="your@email.com" />
            {errors.email && <span className="form-error">{errors.email.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input {...register('phone')} type="tel" className="form-input" placeholder="10-digit number" />
          </div>
          <div className="form-group">
            <label className="form-label">Password *</label>
            <div className="password-wrap">
              <input {...register('password', { required: 'Password required', minLength: { value: 6, message: 'At least 6 characters' } })}
                type={showPassword ? 'text' : 'password'} className="form-input" placeholder="Min 6 characters" />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <span className="form-error">{errors.password.message}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Confirm Password *</label>
            <input {...register('confirm_password', { required: 'Please confirm password', validate: val => val === password || 'Passwords do not match' })}
              type={showPassword ? 'text' : 'password'} className="form-input" placeholder="Repeat password" />
            {errors.confirm_password && <span className="form-error">{errors.confirm_password.message}</span>}
          </div>
          <button type="submit" className="btn btn-primary btn-lg auth-btn" disabled={loading}>
            {loading ? <span className="spinner-dark" /> : <><UserPlus size={18} /> Create Account</>}
          </button>
        </form>

        <p className="auth-footer">Already have an account? <Link to="/account/login">Sign In</Link></p>
      </div>
    </div>
  );
};

export default Register;
