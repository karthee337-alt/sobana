import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCustomer } from '../../api/customerApi';
import './AddCustomer.css';

function AddCustomer() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCustomer({ name, email });
      navigate('/customers');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="add-customer-page">
      <h2>Add Customer</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" placeholder="Name"
          value={name} onChange={e => setName(e.target.value)} required 
        />
        <input 
          type="email" placeholder="Email"
          value={email} onChange={e => setEmail(e.target.value)} required 
        />
        <button type="submit">Add Customer</button>
      </form>
    </div>
  );
}

export default AddCustomer;
