import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message);
        setLoading(false);
        return false;
      }
      const data = await res.json();
      setUser(data);
      setLoading(false);
      return true;
    } catch (err) {
      console.error(err);
      setLoading(false);
      return false;
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
        credentials: 'include',
      });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message);
        setLoading(false);
        return false;
      }
      const data = await res.json();
      setUser(data);
      setLoading(false);
      return true;
    } catch (err) {
      console.error(err);
      setLoading(false);
      return false;
    }
  };

  const logout = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/logout", {
        method: "POST",
        credentials: 'include',
      });
      if (res.ok) setUser(null);
    } catch (err) {
      console.error(err);
    }
  };

  const checkSession = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users/session", { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      } else setUser(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, checkSession, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
