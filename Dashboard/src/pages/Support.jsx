import React, { useState } from 'react';
import '../styles/Support.css';

const Support = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Support ticket submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="support-container">
      <div className="page-header">
        <h1>Support Center</h1>
        <p>How can we help you today?</p>
      </div>

      <div className="support-options">
        <div className="support-card">
          <div className="support-icon">📖</div>
          <h3>FAQ</h3>
          <p>Find answers to common questions</p>
          <button className="support-btn">View FAQs</button>
        </div>
        
        <div className="support-card">
          <div className="support-icon">✉️</div>
          <h3>Contact Us</h3>
          <p>support@userhub.com</p>
          <button className="support-btn">Send Email</button>
        </div>
        
        <div className="support-card">
          <div className="support-icon">💬</div>
          <h3>Live Chat</h3>
          <p>Available 9AM - 6PM</p>
          <button className="support-btn">Start Chat</button>
        </div>
      </div>

      <div className="contact-form">
        <h2>Send us a message</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <textarea
            name="message"
            placeholder="How can we help you?"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit" className="submit-btn">
            Send Message
          </button>
        </form>
        {submitted && (
          <div className="success-message">
            ✓ Message sent successfully! We'll get back to you soon.
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;