import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const savedAuth = localStorage.getItem('isAuthenticated');
    return savedAuth === 'true';
  });
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Demo credentials check
        if (email === 'admin@example.com' && password === 'password123') {
          const userData = {
            name: 'Admin User',
            email: email,
            avatar: '👨‍💼',
            role: 'Administrator'
          };
          setUser(userData);
          setIsAuthenticated(true);
          localStorage.setItem('isAuthenticated', 'true');
          localStorage.setItem('user', JSON.stringify(userData));
          setLoading(false);
          resolve(true);
        } else {
          setLoading(false);
          reject(new Error('Invalid email or password. Use: admin@example.com / password123'));
        }
      }, 1500);
    });
  };

const logout = () => {
  setIsAuthenticated(false);
  setUser(null);

  localStorage.removeItem('isAuthenticated');
  localStorage.removeItem('user');
  localStorage.removeItem('token');

  window.location.href = "/login"; // force redirect
};

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};