import React, { useState } from 'react';
import { FaUsers } from "react-icons/fa";
import { MdDashboard, MdMenu } from "react-icons/md";
import { MdAdminPanelSettings } from "react-icons/md";
import { ImProfile } from "react-icons/im";
import { NavLink } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

      {/* Toggle Button */}
      <div className="sidebar-toggle">
        <MdMenu onClick={toggleSidebar} />
      </div>

      {/* Logo
      {!collapsed && <h2 className="logo">Dashboard</h2>} */}

      <nav className="sidebar-menu">

        <NavLink to="/dashboard" className="menu-item">
          <MdDashboard />
          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        <NavLink to="/users" className="menu-item">
          <FaUsers />
          {!collapsed && <span>Users</span>}
        </NavLink>

        <NavLink to="/about" className="menu-item">
          <span>ℹ️</span>
          {!collapsed && <span>About</span>}
        </NavLink>

        <NavLink to="/settings" className="menu-item">
          <MdAdminPanelSettings />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        <NavLink to="/profile" className="menu-item">
          <ImProfile />
          {!collapsed && <span>Profile</span>}
        </NavLink>

      </nav>
    </div>
  );
};

export default Sidebar;