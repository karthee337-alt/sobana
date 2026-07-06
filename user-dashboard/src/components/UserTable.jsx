import React from 'react';
import '../styles/UserTable.css';

const UserTable = ({ users = [] }) => {
  return (
    <table className="user-table">

      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>City</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.address?.city}</td>
          </tr>
        ))}
      </tbody>

    </table>
  );
};

export default UserTable;