import axios from 'axios';

/**
 * Central Axios instance.
 * - In development: proxy rewrites /api → http://localhost:5000/api
 * - In production:  VITE_API_URL points to your deployed backend
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}`
    : '',           // empty = use Vite dev proxy (/api/...)
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT automatically for admin requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
