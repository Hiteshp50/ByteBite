import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    const storedAdmin = localStorage.getItem('adminInfo');
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin));
    }
  }, []);

  const login = async (email, password) => {
    const { data } = await axios.post('http://localhost:5000/api/users/login', { email, password });
    if (data && data.isAdmin) {
      localStorage.setItem('adminInfo', JSON.stringify(data));
      setAdmin(data);
      return data;
    } else {
      throw new Error('Not authorized as an admin');
    }
  };

  const logout = () => {
    localStorage.removeItem('adminInfo');
    setAdmin(null);
    toast.info('Admin logged out');
  };

  return (
    <AdminAuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export default AdminAuthContext;