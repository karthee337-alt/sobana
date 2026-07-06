import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPaymentById } from '../../api/paymentApi';
import Loader from '../../components/Common/Loader';
import './PaymentReceipt.css';

function PaymentReceipt() {
  const { id } = useParams();
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPaymentById(id).then(res => {
      setPayment(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader />;
  if (!payment) return <p>Payment not found.</p>;
  return (
    <div className="payment-receipt-page">
      <h2>Payment Receipt</h2>
      <p><strong>Payment ID:</strong> {payment.id}</p>
      <p><strong>Loan ID:</strong> {payment.loanId}</p>
      <p><strong>Amount:</strong> {payment.amount}</p>
      <p><strong>Date:</strong> {payment.date}</p>
      {/* More details as needed */}
    </div>
  );
}

export default PaymentReceipt;
