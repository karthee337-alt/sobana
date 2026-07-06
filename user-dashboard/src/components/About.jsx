import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-header">
        <h1>About This Project</h1>
        <p>Learn more about the User Dashboard application</p>
      </div>
      
      <div className="about-content">
        <div className="about-card">
          <div className="about-icon">🎯</div>
          <h3>Purpose</h3>
          <p>This dashboard demonstrates the power of React Hooks in building modern, responsive web applications.</p>
        </div>
        
        <div className="about-card">
          <div className="about-icon">⚛️</div>
          <h3>Technologies Used</h3>
          <ul>
            <li>React 18 with Hooks</li>
            <li>Context API for state management</li>
            <li>Modern CSS with Grid & Flexbox</li>
            <li>REST API Integration</li>
          </ul>
        </div>
        
        <div className="about-card">
          <div className="about-icon">🎨</div>
          <h3>Features</h3>
          <ul>
            <li>Real-time user search</li>
            <li>Dark/Light theme toggle</li>
            <li>Responsive card layout</li>
            <li>Optimized performance</li>
          </ul>
        </div>
        
        <div className="about-card">
          <div className="about-icon">🔒</div>
          <h3>Authentication</h3>
          <ul>
            <li>Secure login system</li>
            <li>Session persistence</li>
            <li>Protected routes</li>
            <li>Demo credentials provided</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;