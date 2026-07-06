import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import Dashboard from '../pages/Dashboard/Dashboard';
import Customers from '../pages/Customers/Customers';
import AddCustomer from '../pages/Customers/AddCustomer';
import CustomerDetails from '../pages/Customers/CustomerDetails';
import Loans from '../pages/Loans/Loans';
import ApplyLoan from '../pages/Loans/ApplyLoan';
import LoanDetails from '../pages/Loans/LoanDetails';
import EMIHistory from '../pages/Loans/EMIHistory';
import Payments from '../pages/Payments/Payments';
import CollectPayment from '../pages/Payments/CollectPayment';
import PaymentReceipt from '../pages/Payments/PaymentReceipt';
import LoanReports from '../pages/Reports/LoanReports';
import CollectionReports from '../pages/Reports/CollectionReports';
import CustomerReports from '../pages/Reports/CustomerReports';
import Settings from '../pages/Settings/Settings';
import ProtectedRoute from './ProtectedRoute';

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route path="/" element={<ProtectedRoute />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customers/add" element={<AddCustomer />} />
          <Route path="customers/:id" element={<CustomerDetails />} />
          <Route path="loans" element={<Loans />} />
          <Route path="loans/apply" element={<ApplyLoan />} />
          <Route path="loans/:id" element={<LoanDetails />} />
          <Route path="loans/:id/emi-history" element={<EMIHistory />} />
          <Route path="payments" element={<Payments />} />
          <Route path="payments/collect" element={<CollectPayment />} />
          <Route path="payments/:id" element={<PaymentReceipt />} />
          <Route path="reports/loans" element={<LoanReports />} />
          <Route path="reports/collections" element={<CollectionReports />} />
          <Route path="reports/customers" element={<CustomerReports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRoutes;
