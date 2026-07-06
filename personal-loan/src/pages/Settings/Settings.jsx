import React, { useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';
import './Settings.css';

function Settings() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="settings-page">
      <h2>Settings</h2>
      <div>
        <label>Theme:</label>
        <button onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>
    </div>
  );
}

export default Settings;
