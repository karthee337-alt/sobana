import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Users from './components/Users';
import About from './components/About';
import Settings from './components/Settings';
import Profile from './components/Profile';
import UserTable from './components/UserTable';
import UserChart from './components/UserChart';

import { decodeToken } from './utils/auth';

import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {

  const token = localStorage.getItem('token');

  // No token
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Decode token
  const decoded = decodeToken(token);

  // Expired token
  if (!decoded || decoded.exp < Date.now()) {

    localStorage.removeItem('token');
    localStorage.removeItem('user');

    return <Navigate to="/login" replace />;
  }

  return children;
};

// Main Layout
const MainLayout = ({ children }) => {
  return (
    <div className="app">
      <Sidebar />
      <Navbar />

      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

const AppContent = () => {

  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Users />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/about"
        element={
          <ProtectedRoute>
            <MainLayout>
              <About />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Settings />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/UserTable"
        element={
          <ProtectedRoute>
            <MainLayout>
              <UserTable />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/UserChart"
        element={
          <ProtectedRoute>
            <MainLayout>
              <UserChart />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Profile />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;