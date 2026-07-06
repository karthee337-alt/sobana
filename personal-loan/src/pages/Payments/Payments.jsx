import React, { useEffect, useState } from 'react';
import PaymentTable from '../../components/Tables/PaymentTable';
import { getPayments } from '../../api/paymentApi';
import Loader from '../../components/Common/Loader';
import './Payments.css';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPayments().then(res => {
      setPayments(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="payments-page">
      <h2>Payments</h2>
      {loading ? <Loader /> : <PaymentTable payments={payments} />}
    </div>
  );
}

export default Payments;
