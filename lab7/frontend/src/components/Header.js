import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header style={headerStyle}>
      <div style={containerStyle}>
        <Link to="/" style={logoStyle}>Газар Хуваалцах</Link>

        <nav style={navStyle}>
          {user ? (
            <>
              <span style={userStyle}>Сайн байна уу, {user.name}</span>
              <Link to="/places" style={linkStyle}>Миний газрууд</Link>
              <button onClick={handleLogout} style={logoutButtonStyle}>Гарах</button>
            </>
          ) : (
            <>
              <Link to="/authenticate" style={linkStyle}>Бүртгүүлэх/Нэвтрэх</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

const headerStyle = {
  backgroundColor: '#2c3e50',
  color: 'white',
  padding: '1rem 0',
  marginBottom: '2rem'
};

const containerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
};

const logoStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1.5rem',
  fontWeight: 'bold'
};

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  transition: 'background-color 0.3s'
};

const userStyle = {
  marginRight: '1rem'
};

const logoutButtonStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  border: 'none',
  padding: '0.5rem 1rem',
  borderRadius: '4px',
  cursor: 'pointer'
};

export default Header;