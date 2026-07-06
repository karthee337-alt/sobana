import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { api } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState(() => {
    return localStorage.getItem('userSearch') || '';
  });
  const [loading, setLoading] = useState(true);
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await api.getUsers();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('userSearch', search);
  }, [search]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredUsers = useMemo(() => {
    if (!search.trim()) return users;
    return users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  if (loading) {
    return <LoadingSpinner message="Fetching users..." />;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>User Dashboard</h1>
        <p>Manage and search your users</p>
      </div>

      <div className="search-wrapper">
        <input
          ref={inputRef}
          type="text"
          placeholder="🔍 Search by name..."
          value={search}
          onChange={handleSearch}
          className="search-input"
        />
        {search && (
          <button 
            className="clear-search"
            onClick={() => setSearch('')}
          >
            ✕
          </button>
        )}
      </div>

      <div className="results-count">
        Found {filteredUsers.length} user{filteredUsers.length !== 1 ? 's' : ''}
      </div>

      {filteredUsers.length === 0 ? (
        <div className="no-data">
          <span className="no-data-icon">😕</span>
          <h3>No users found</h3>
          <p>No users matching "{search}"</p>
        </div>
      ) : (
        <div className="card-grid">
          {filteredUsers.map(user => (
            <div key={user.id} className="user-card">
              <div className="card-header">
                <div className="card-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="card-badge">ID: {user.id}</div>
              </div>
              <h3 className="user-name">{user.name}</h3>
              <p className="user-email">📧 {user.email}</p>
              <p className="user-website">🌐 {user.website}</p>
              <div className="card-footer">
                <span className="company-info">🏢 {user.company?.name}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;