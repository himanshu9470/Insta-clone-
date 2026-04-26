import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    fullName: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password || !formData.fullName) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const result = await register(formData);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-gradient"></div>
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">📸</div>
            <h1 className="auth-brand">Instogram</h1>
            <p className="auth-subtitle">Sign up to see photos and videos from your friends</p>
          </div>

          {error && (
            <div className="auth-error">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <input
                type="email"
                id="register-email"
                name="email"
                placeholder=" "
                value={formData.email}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
                autoComplete="email"
              />
              <label htmlFor="register-email" className="input-label">Email</label>
            </div>

            <div className="input-group">
              <input
                type="text"
                id="register-fullname"
                name="fullName"
                placeholder=" "
                value={formData.fullName}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
                autoComplete="name"
              />
              <label htmlFor="register-fullname" className="input-label">Full Name</label>
            </div>

            <div className="input-group">
              <input
                type="text"
                id="register-username"
                name="username"
                placeholder=" "
                value={formData.username}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
                autoComplete="username"
              />
              <label htmlFor="register-username" className="input-label">Username</label>
            </div>

            <div className="input-group">
              <input
                type="password"
                id="register-password"
                name="password"
                placeholder=" "
                value={formData.password}
                onChange={handleChange}
                className="auth-input"
                disabled={loading}
                autoComplete="new-password"
              />
              <label htmlFor="register-password" className="input-label">Password</label>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? (
                <span className="btn-loading">
                  <span className="btn-spinner"></span>
                  Creating account...
                </span>
              ) : (
                'Sign Up'
              )}
            </button>
          </form>

          <p className="auth-terms">
            By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
          </p>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <div className="auth-footer">
            Already have an account?{' '}
            <Link to="/login" className="auth-link">Log in</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
