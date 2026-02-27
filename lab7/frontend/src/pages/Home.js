import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h1 style={titleStyle}>Газрын мэдээлэл хуваалцах</h1>
        <p style={subtitleStyle}>Дуртай газруудаа бусдад хуваалц</p>

        {user ? (
          <div style={buttonGroupStyle}>
            <Link to="/places" style={primaryButtonStyle}>Миний газруудыг харах</Link>
            <Link to="/places/new" style={secondaryButtonStyle}>Шинэ газар нэмэх</Link>
          </div>
        ) : (
          <div style={buttonGroupStyle}>
            <Link to="/authenticate" style={primaryButtonStyle}>Эхлэх</Link>
          </div>
        )}
      </div>
    </div>
  );
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
};

const heroStyle = {
  textAlign: 'center',
  padding: '4rem 0'
};

const titleStyle = {
  fontSize: '3rem',
  marginBottom: '1rem',
  color: '#2c3e50'
};

const subtitleStyle = {
  fontSize: '1.2rem',
  marginBottom: '2rem',
  color: '#7f8c8d'
};

const buttonGroupStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center'
};

const primaryButtonStyle = {
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.75rem 2rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontWeight: 'bold'
};

const secondaryButtonStyle = {
  backgroundColor: 'transparent',
  color: '#3498db',
  padding: '0.75rem 2rem',
  textDecoration: 'none',
  border: '2px solid #3498db',
  borderRadius: '4px',
  fontWeight: 'bold'
};

export default Home;