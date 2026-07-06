import axiosInstance from './axios';

// Get all customers or with optional query params
export const getCustomers = () => {
  return axiosInstance.get('/customers');
};

// Add a new customer
export const addCustomer = (customerData) => {
  return axiosInstance.post('/customers', customerData);
};

// Get details of a specific customer by ID
export const getCustomerById = (customerId) => {
  return axiosInstance.get(`/customers/${customerId}`);
};
