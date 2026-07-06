import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Profile.css';

const Profile = () => {

  const { user } = useAuth();

  const [isEditing, setIsEditing] = useState(false);

  const [profileData, setProfileData] = useState({
    name: user?.name || 'User',
    email: user?.email || 'user@example.com',
    role: user?.role || 'User',
  });

  const [isDeleted, setIsDeleted] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile Updated Successfully');
  };

  const handleDelete = () => {
    setIsDeleted(true);
  };

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };

  if (isDeleted) {
    return (
      <div className="profile">
        <h1>Profile Deleted</h1>
      </div>
    );
  }

  return (
    <div className="profile">

      <div className="profile-header">
        <h1>My Profile</h1>
        <p>View and manage your profile information</p>
      </div>

      <div className="profile-content">

        <div className="profile-card">

          {/* Top Right Buttons */}
          <div className="top-buttons">

            {!isEditing ? (
              <button
                className="edit-btn"
                onClick={handleEdit}
              >
                Edit
              </button>
            ) : (
              <button
                className="save-btn"
                onClick={handleSave}
              >
                Save
              </button>
            )}

            <button
              className="delete-btn"
              onClick={handleDelete}
            >
              Delete
            </button>

          </div>

          <div className="profile-avatar">
            {user?.avatar || '👤'}
          </div>

          {/* Editable Name */}
          {isEditing ? (
            <input
              type="text"
              name="name"
              value={profileData.name}
              onChange={handleChange}
              className="edit-input"
            />
          ) : (
            <h2 className="profile-name">
              {profileData.name}
            </h2>
          )}

          {/* Editable Role */}
          {isEditing ? (
            <input
              type="text"
              name="role"
              value={profileData.role}
              onChange={handleChange}
              className="edit-input"
            />
          ) : (
            <p className="profile-role">
              {profileData.role}
            </p>
          )}

          <div className="profile-details">

            <div className="detail-item">
              <span className="detail-icon">📧</span>
              <span className="detail-label">Email:</span>

              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleChange}
                  className="edit-input"
                />
              ) : (
                <span className="detail-value">
                  {profileData.email}
                </span>
              )}
            </div>

            <div className="detail-item">
              <span className="detail-icon">🆔</span>
              <span className="detail-label">User ID:</span>
              <span className="detail-value">#USR001</span>
            </div>

            <div className="detail-item">
              <span className="detail-icon">📅</span>
              <span className="detail-label">Joined:</span>
              <span className="detail-value">January 2024</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;