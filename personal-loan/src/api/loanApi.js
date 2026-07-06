import axiosInstance from './axios';

// Get all loans
export const getLoans = () => {
  return axiosInstance.get('/loans');
};

// Apply for a new loan
export const applyLoan = (loanData) => {
  return axiosInstance.post('/loans', loanData);
};

// Get details of a specific loan by ID
export const getLoanById = (loanId) => {
  return axiosInstance.get(`/loans/${loanId}`);
};

// Get EMI payment history for a loan
export const getEMIHistory = (loanId) => {
  return axiosInstance.get(`/loans/${loanId}/emis`);
};
