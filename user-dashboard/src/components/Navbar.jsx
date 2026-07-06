import React from 'react';
import { PiPowerBold } from "react-icons/pi";
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Navbar.css';

const Navbar = ({ setActivePage }) => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { logout, user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>User Dashboard</h2>
      </div>
      <div className="navbar-actions">
        <button className="theme-btn" onClick={toggleTheme}>
          {isDarkMode ? '☀️' : '🌙'}
        </button>
        <button className="logout-btn" onClick={logout}>
          <PiPowerBold />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;