import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collectPayment } from '../../api/paymentApi';
import './CollectPayment.css';

function CollectPayment() {
  const [loanId, setLoanId] = useState('');
  const [amount, setAmount] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await collectPayment({ loanId, amount });
      navigate('/payments');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="collect-payment-page">
      <h2>Collect Payment</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" placeholder="Loan ID"
          value={loanId} onChange={e => setLoanId(e.target.value)} required 
        />
        <input 
          type="number" placeholder="Amount"
          value={amount} onChange={e => setAmount(e.target.value)} required 
        />
        <button type="submit">Submit Payment</button>
      </form>
    </div>
  );
}

export default CollectPayment;
