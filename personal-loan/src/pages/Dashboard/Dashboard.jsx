import React, { useEffect, useState } from 'react';
import DashboardCards from '../../components/Cards/DashboardCards';
import { getCustomers } from '../../api/customerApi';
import { getLoans } from '../../api/loanApi';
import { getPayments } from '../../api/paymentApi';
import Loader from '../../components/Common/Loader';
import './Dashboard.css';

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [custRes, loanRes, payRes] = await Promise.all([
          getCustomers(), getLoans(), getPayments()
        ]);
        setData({
          totalCustomers: custRes.data.length,
          totalLoans: loanRes.data.length,
          totalPayments: payRes.data.length
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <Loader />;
  return (
    <div className="dashboard-page">
      <h2>Dashboard</h2>
      <DashboardCards data={data} />
    </div>
  );
}

export default Dashboard;
