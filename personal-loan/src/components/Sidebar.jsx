import React from 'react';
import { NavLink } from 'react-router-dom';
import Navbar from './components/Sidebar.jsx';
import './Sidebar.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      <ul>
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
        <li><NavLink to="/customers">Customers</NavLink></li>
        <li><NavLink to="/loans">Loans</NavLink></li>
        <li><NavLink to="/payments">Payments</NavLink></li>
        <li><NavLink to="/reports">Reports</NavLink></li>
        <li><NavLink to="/settings">Settings</NavLink></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
