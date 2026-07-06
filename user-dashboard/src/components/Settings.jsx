import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import '../styles/Settings.css';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="form-section">
            <div className="form-group">
              <label>First name:</label>
              <input type="text" defaultValue=" " />
            </div>

            <div className="form-group">
              <label>Last name:</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Customer:</label>
              <input type="text" defaultValue="Mobil Information Systems Ltd" />
            </div>

            <div className="form-group">
              <label>Language:</label>
              <select>
                <option>English</option>
              </select>
            </div>

            <div className="btn-row">
              <button className="ok-btn">Ok</button>
              <button className="cancel-btn">Cancel</button>
            </div>
          </div>
        );

      case 'display':
        return (
          <div className="simple-section">
            <h3>Display Settings</h3>
            <button onClick={toggleTheme}>
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        );

      case 'messaging':
        return <h3>Messaging Settings Coming Soon</h3>;

      case 'reports':
        return <h3>Reports Settings Coming Soon</h3>;

      case 'links':
        return <h3>Links Settings Coming Soon</h3>;

           default:
        return null;
    }
  };

  return (
    <div className="settings">

      {/* HEADER */}
      <div className="settings-header">
        <h1>Settings</h1>
      </div>

      {/* TABS */}
      <div className="tabs">
        <button onClick={() => setActiveTab('profile')}>Profile</button>
        <button onClick={() => setActiveTab('display')}>Display</button>
        <button onClick={() => setActiveTab('messaging')}>Messaging</button>
        <button onClick={() => setActiveTab('reports')}>Reports</button>
        <button onClick={() => setActiveTab('links')}>Links</button>
       
      </div>

      {/* CONTENT */}
      <div className="settings-content">
        {renderContent()}
      </div>

    </div>
  );
};

export default Settings;