import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import '../styles/Settings.css';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('english');

  return (
    <div className="settings-container">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your preferences and account</p>
      </div>

      <div className="settings-sections">
        <div className="settings-section">
          <h2>Profile Information</h2>
          <div className="profile-info">
            <div className="info-row">
              <span>Name:</span>
              <strong>{user?.name || 'Admin User'}</strong>
            </div>
            <div className="info-row">
              <span>Email:</span>
              <strong>{user?.email || 'admin@example.com'}</strong>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h2>Appearance</h2>
          <div className="setting-item">
            <div className="setting-label">
              <span>🌙 Dark Mode</span>
              <p>Switch between light and dark theme</p>
            </div>
            <button onClick={toggleTheme} className="theme-toggle-setting">
              {isDarkMode ? 'Switch to Light' : 'Switch to Dark'}
            </button>
          </div>
        </div>

        <div className="settings-section">
          <h2>Notifications</h2>
          <div className="setting-item">
            <div className="setting-label">
              <span>🔔 Email Notifications</span>
              <p>Receive updates and alerts via email</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h2>Language</h2>
          <div className="setting-item">
            <div className="setting-label">
              <span>🌐 Select Language</span>
              <p>Choose your preferred language</p>
            </div>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="language-select"
            >
              <option value="english">English</option>
              <option value="spanish">Spanish</option>
              <option value="french">French</option>
              <option value="german">German</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;