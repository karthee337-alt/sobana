import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getLoanById } from '../../api/loanApi';
import Loader from '../../components/Common/Loader';
import './LoanDetails.css';

function LoanDetails() {
  const { id } = useParams();
  const [loan, setLoan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLoanById(id).then(res => {
      setLoan(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader />;
  if (!loan) return <p>Loan not found.</p>;
  return (
    <div className="loan-details-page">
      <h2>Loan Details</h2>
      <p><strong>Amount:</strong> {loan.amount}</p>
      <p><strong>Interest Rate:</strong> {loan.interestRate}%</p>
      <p><strong>Tenure:</strong> {loan.tenure} months</p>
      <p><strong>Status:</strong> {loan.status}</p>
      {/* More details if needed */}
    </div>
  );
}

export default LoanDetails;
