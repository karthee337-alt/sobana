import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCustomerById } from '../../api/customerApi';
import Loader from '../../components/Common/Loader';
import './CustomerDetails.css';

function CustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomerById(id).then(res => {
      setCustomer(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader />;
  if (!customer) return <p>Customer not found.</p>;
  return (
    <div className="customer-details-page">
      <h2>Customer Details</h2>
      <p><strong>Name:</strong> {customer.name}</p>
      <p><strong>Email:</strong> {customer.email}</p>
      {/* Add more fields as needed */}
    </div>
  );
}

export default CustomerDetails;
