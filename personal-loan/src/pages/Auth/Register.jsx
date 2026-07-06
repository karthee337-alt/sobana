import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import RegisterForm from '../../components/Forms/RegisterForm';
import { register } from '../../api/authApi';
import './Register.css';

function Register() {
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  const handleRegister = async (userData) => {
    try {
      await register(userData);
      setMessage('Registration successful. Please login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMessage('Registration failed. Try again.');
    }
  };

  return (
    <div className="register-page">
      <h2>Register</h2>
      {message && <p>{message}</p>}
      <RegisterForm onSubmit={handleRegister} />
      <p>
        Already have an account? <Link to="/login">Login here.</Link>
      </p>
    </div>
  );
}

export default Register;
