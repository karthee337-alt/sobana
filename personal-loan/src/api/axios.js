import axios from 'axios';

// Create an Axios instance with baseURL from environment
const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL
});
axiosInstance.defaults.headers.common['Content-Type'] = 'application/json';

// (Optional) Add request interceptor to include auth token if available
axiosInstance.interceptors.request.use(config => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
}, error => Promise.reject(error));

export default axiosInstance;
