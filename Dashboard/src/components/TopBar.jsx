import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import '../styles/TopBar.css';

const TopBar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login')
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h3 className="welcome-text">
          Welcome back, <span className="user-name-top">{user?.name || 'Admin'}!</span>
        </h3>
      </div>
      
      <div className="topbar-right">
        <div className="user-info-top">
          <div className="user-avatar-top">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div className="user-details-top">
            <span className="user-name-text">{user?.name || 'Admin User'}</span>
            <span className="user-email-text">{user?.email || 'admin@example.com'}</span>
          </div>
        </div>
        
        <button onClick={toggleTheme} className="topbar-btn theme-btn">
          {isDarkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
        
        <button onClick={handleLogout} className="topbar-btn logout-btn">
          🚪 Logout
        </button>
      </div>
    </div>
  );
};

export default TopBar;