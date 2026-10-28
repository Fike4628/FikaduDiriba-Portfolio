import { useState, useEffect } from 'react';
import axios from 'axios';

export default function useAuth() {
  const [admin,   setAdmin]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) { setLoading(false); return; }
    axios.get('/api/admin/verify', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setAdmin(res.data.admin))
      .catch(() => localStorage.removeItem('admin_token'))
      .finally(() => setLoading(false));
  }, []);

  const login = async (username, password) => {
    const res = await axios.post('/api/admin/login', { username, password });
    localStorage.setItem('admin_token', res.data.token);
    setAdmin(res.data.admin);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setAdmin(null);
  };

  const token = () => localStorage.getItem('admin_token');

  return { admin, loading, login, logout, token };
}
