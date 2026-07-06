import React from 'react';
import { Link } from 'react-router-dom';
import './Tables.css';

function CustomerTable({ loans }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th><th>Customer</th><th>Amount</th><th>Status</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        {loans.map(loan => (
          <tr key={loan.id}>
            <td>{loan.id}</td>
            <td>{loan.customerName}</td>
            <td>{loan.amount}</td>
            <td>{loan.status}</td>
            <td>
              <Link to={`/loans/${loan.id}`}>Details</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default CustomerTable;
