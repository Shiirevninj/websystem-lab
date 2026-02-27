import { createContext, useContext, useState } from 'react';

export const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tokens, setTokens] = useState({ access_token: '', refresh_token: '' });

  const login = async (email, password) => {
    const res = await fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) return false;
    const data = await res.json();
    setUser(data.user);
    setTokens({ access_token: data.access_token, refresh_token: data.refresh_token });
    return true;
  };

const register = async (name, email, password) => {
  try {
    const res = await fetch('http://localhost:5000/api/users/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!data.success) return data; 
    setUser(data.data.user);
    setTokens({ access_token: data.data.access_token, refresh_token: data.data.refresh_token });
    return data;
  } catch (err) {
    return { success: false, message: 'Server алдаа гарлаа' };
  }
};


  const refreshAccessToken = async () => {
    if (!tokens.refresh_token) return false;
    const res = await fetch('http://localhost:5000/api/users/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: tokens.refresh_token })
    });
    if (!res.ok) return false;
    const data = await res.json();
    setTokens(prev => ({ ...prev, access_token: data.access_token }));
    return true;
  };

  const logout = async () => {
    if (tokens.refresh_token) {
      await fetch('http://localhost:5000/api/users/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tokens.refresh_token })
      });
    }
    setUser(null);
    setTokens({ access_token: '', refresh_token: '' });
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, tokens, refreshAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
};
