import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { applyLoan } from '../../api/loanApi';
import { calculateEMI } from '../../utils/emiCalculator';
import './ApplyLoan.css';

function ApplyLoan() {
  const [amount, setAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [monthlyEMI, setMonthlyEMI] = useState(null);
  const navigate = useNavigate();

  const handleCalculate = () => {
    const emi = calculateEMI(parseFloat(amount), parseFloat(interestRate), parseInt(tenure));
    setMonthlyEMI(emi.toFixed(2));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await applyLoan({ amount, interestRate, tenure });
      navigate('/loans');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="apply-loan-page">
      <h2>Apply Loan</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="number" placeholder="Loan Amount"
          value={amount} onChange={e => setAmount(e.target.value)} required 
        />
        <input 
          type="number" placeholder="Annual Interest Rate (%)"
          value={interestRate} onChange={e => setInterestRate(e.target.value)} required 
        />
        <input 
          type="number" placeholder="Tenure (months)"
          value={tenure} onChange={e => setTenure(e.target.value)} required 
        />
        <button type="button" onClick={handleCalculate}>Calculate EMI</button>
        {monthlyEMI && <p>Estimated EMI: {monthlyEMI}</p>}
        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default ApplyLoan;
