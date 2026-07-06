import React from 'react';
import { FaUser } from "react-icons/fa";
import '../styles/UserCard.css';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <div className="card-content">
        <div className="user-icon">
        <FaUser />
        </div>
        <h3 className="user-name">{user.name}</h3>
        <div className="user-info">
          <span className="info-icon">📧</span>
          <span className="info-text">{user.email}</span>
        </div>
        <div className="user-info">
          <span className="info-icon">🌐</span>
          <span className="info-text">{user.website}</span>
        </div>
      </div>
    </div>
  );
};

export default UserCard;