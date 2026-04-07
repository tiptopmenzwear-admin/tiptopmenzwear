import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('tiptop_admin');
    const token = localStorage.getItem('tiptop_admin_token');
    if (stored && token) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('tiptop_admin', JSON.stringify(userData));
    localStorage.setItem('tiptop_admin_token', token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tiptop_admin');
    localStorage.removeItem('tiptop_admin_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
