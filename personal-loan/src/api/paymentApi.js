import axiosInstance from './axios';

// Get all payments
export const getPayments = () => {
  return axiosInstance.get('/payments');
};

// Collect a new payment
export const collectPayment = (paymentData) => {
  return axiosInstance.post('/payments', paymentData);
};

// Get details of a specific payment (receipt) by ID
export const getPaymentById = (paymentId) => {
  return axiosInstance.get(`/payments/${paymentId}`);
};
