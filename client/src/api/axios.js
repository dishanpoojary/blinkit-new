import axios from 'axios';

// Use the VITE_API_URL environment variable if available, otherwise default to local development URL
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const axiosInstance = axios.create({
  baseURL: API_URL,
});

export default axiosInstance;
