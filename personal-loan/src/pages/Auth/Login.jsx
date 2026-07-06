import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import LoginForm from '../../components/Forms/LoginForm';
import { login } from '../../api/authApi';
import { useAuth } from '../../hooks/useAuth';
import './Login.css';

function Login() {
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { setAuthData } = useAuth();

  const handleLogin = async (credentials) => {
    try {
      const response = await login(credentials);
      const data = response.data;
      // Save tokens/user info in context and localStorage
      setAuthData(data);
      localStorage.setItem('accessToken', data.accessToken);
      navigate('/dashboard');
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <LoginForm onSubmit={handleLogin} />
      <p>
        Don't have an account? <Link to="/register">Register here.</Link>
      </p>
    </div>
  );
}

export default Login;
