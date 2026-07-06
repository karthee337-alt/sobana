import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEMIHistory } from '../../api/loanApi';
import Loader from '../../components/Common/Loader';
import './EMIHistory.css';

function EMIHistory() {
  const { id } = useParams();
  const [emis, setEmis] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEMIHistory(id).then(res => {
      setEmis(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [id]);

  if (loading) return <Loader />;
  return (
    <div className="emi-history-page">
      <h2>EMI History</h2>
      <table className="table">
        <thead><tr><th>Month</th><th>Amount Paid</th><th>Date</th></tr></thead>
        <tbody>
          {emis.map((emi, index) => (
            <tr key={index}>
              <td>{emi.month}</td>
              <td>{emi.amountPaid}</td>
              <td>{emi.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EMIHistory;
