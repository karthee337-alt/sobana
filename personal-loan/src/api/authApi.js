import axiosInstance from './axios';

// User login: POST credentials to /auth/login
export const login = (credentials) => {
  return axiosInstance.post('/auth/login', credentials);
};

// User registration: POST new user data to /auth/register
export const register = (userData) => {
  return axiosInstance.post('/auth/register', userData);
};
