import React from 'react';
import '../styles/Analytics.css';

const Analytics = () => {
  const stats = [
    { label: 'Total Users', value: '1,234', change: '+12%', icon: '👥' },
    { label: 'Active Sessions', value: '456', change: '+5%', icon: '🟢' },
    { label: 'Bounce Rate', value: '34%', change: '-2%', icon: '📉' },
    { label: 'Avg. Time', value: '4m 32s', change: '+18s', icon: '⏱️' },
  ];

  return (
    <div className="analytics-container">
      <div className="page-header">
        <h1>Analytics Dashboard</h1>
        <p>View your key metrics and statistics</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
              <span className={`stat-change ${stat.change.includes('+') ? 'positive' : 'negative'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="chart-placeholder">
        <h3>User Growth (Last 7 Weeks)</h3>
        <div className="chart-bars">
          {[65, 45, 78, 82, 95, 88, 92].map((height, i) => (
            <div key={i} className="bar-container">
              <div className="bar" style={{ height: `${height}%` }}></div>
              <span>Week {i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;