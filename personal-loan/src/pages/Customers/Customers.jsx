import React, { useEffect, useState } from 'react';
import CustomerTable from '../../components/Tables/CustomerTable';
import { getCustomers } from '../../api/customerApi';
import Loader from '../../components/Common/Loader';
import './Customers.css';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomers().then(res => {
      setCustomers(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="customers-page">
      <h2>Customers</h2>
      {loading ? <Loader /> : <CustomerTable customers={customers} />}
    </div>
  );
}

export default Customers;
