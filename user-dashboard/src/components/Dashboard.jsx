import React from 'react';
import UserTable from './UserTable';
import Cards from './Cards';
import UserChart from './UserChart';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const users = [
    { id: 1, name: "karthik", email: "karthik@gmail.com", address: { city: "Chennai" } },
    { id: 2, name: "Sara", email: "sara@gmail.com", address: { city: "Veloore" } },
    { id: 3, name: "ashok", email: "ashok@gmail.com", address: { city: "Delhi" } }
  ];

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>User Dashboard</h1>
      </div>

      {/* Cards Section */}
      <div className="cards-container">
        
        <Cards title="Total Users" count={users.length} />

        <Cards title="Active Users" count="2" />

        <Cards title="Inactive Users" count="1" />
        
      </div>

      {/* Table */}
      <UserTable users={users} />

      {/* Chart */}
      <UserChart users={users} />

    </div>
  );
};

export default Dashboard;