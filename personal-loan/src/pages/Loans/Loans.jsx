import React, { useEffect, useState } from 'react';
import LoanTable from '../../components/Tables/LoanTable';
import { getLoans } from '../../api/loanApi';
import Loader from '../../components/Common/Loader';
import './Loans.css';

function Loans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLoans().then(res => {
      setLoans(res.data);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="loans-page">
      <h2>Loans</h2>
      {loading ? <Loader /> : <LoanTable loans={loans} />}
    </div>
  );
}

export default Loans;
