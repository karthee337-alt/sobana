import React, { useContext } from 'react';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider, ThemeContext } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import './styles/global.css';

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <AuthProvider>
      <ThemeProvider>
        <div className={`app ${theme}`}>
          <Navbar />
          <div className="main-content">
            <Sidebar />
            <AppRoutes />
          </div>
        </div>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
