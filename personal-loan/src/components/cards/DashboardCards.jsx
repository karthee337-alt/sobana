import React from 'react';
import './Cards.css';

function DashboardCards({ data }) {
  return (
    <div className="dashboard-cards">
      <div className="card">
        <h3>Total Customers</h3>
        <p>{data.totalCustomers}</p>
      </div>
      <div className="card">
        <h3>Total Loans</h3>
        <p>{data.totalLoans}</p>
      </div>
      <div className="card">
        <h3>Total Payments</h3>
        <p>{data.totalPayments}</p>
      </div>
    </div>
  );
}

export default DashboardCards;
