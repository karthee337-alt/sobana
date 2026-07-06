import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import '../styles/Login.css';
import { generateToken } from '../utils/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
const { loading, isAuthenticated } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const emailInputRef = useRef(null);
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Focus email input on mount
  useEffect(() => {
    if (emailInputRef.current) {
      emailInputRef.current.focus();
    }
  }, []);

 const handleSubmit = async (e) => {

  e.preventDefault();

  setError('');
  setSuccess(false);

  // Validation
  if (!email || !password) {
    setError('Please fill in all fields');
    return;
  }

  // Demo Login
  if (
    email !== 'admin@example.com' ||
    password !== 'password123'
  ) {
    setError('Invalid email or password');
    return;
  }

  // User Data
  const user = {
    email,
    role: 'admin'
  };

  // Generate Token
  const token = generateToken(user);

  // Store in localStorage
  localStorage.setItem('token', token);

  localStorage.setItem(
    'user',
    JSON.stringify(user)
  );

  setSuccess(true);

  setTimeout(() => {
    navigate('/dashboard');
  }, 1000);
};

  return (
    <div className="login-container">
      <button className="login-theme-toggle" onClick={toggleTheme}>
        {isDarkMode ? '☀️' : '🌙'}
      </button>
      
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo">🚀</div>
          <h1>Welcome Back</h1>
          <p>Sign in to access your dashboard</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">
              <span className="label-icon">📧</span>
              Email Address
            </label>
            <input
              ref={emailInputRef}
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              disabled={loading}
              autoComplete="off"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">
              <span className="label-icon">🔒</span>
              Password
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>
          
          {error && (
            <div className="error-message">
              <span>⚠️</span>
              {error}
            </div>
          )}
          
          {success && (
            <div className="success-message">
              <span>✅</span>
              Login successful! Redirecting...
            </div>
          )}
          
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-small"></span>
                Logging in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
          
          <div className="demo-credentials">
            <p>Demo Credentials:</p>
            <div className="demo-box">
              <span>📧 admin@example.com</span>
              <span>🔑 password123</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;