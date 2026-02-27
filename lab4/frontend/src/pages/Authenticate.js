import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai';


const Authenticate = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) {
      setError('');
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      return 'Цахим шуудан ба нууц үгээ оруулна уу';
    }

    if (!isLogin) {
      if (!formData.name) {
        return 'Нэрээ оруулна уу';
      }
      if (formData.password !== formData.confirmPassword) {
        return 'Нууц үг тохирохгүй байна';
      }
      if (formData.password.length < 6) {
        return 'Нууц үг хамгийн багадаа 6 тэмдэгтээс бүрдэнэ';
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return 'Хүчингүй цахим шуудан';
    }

    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    let success = false;

    if (isLogin) {
      success = login(formData.email, formData.password);
      if (!success) {
        setError('Цахим шуудан эсвэл нууц үг буруу байна');
      }
    } else {
      success = register(formData.name, formData.email, formData.password);
      if (!success) {
        setError('Энэ цахим шууданаар бүртгэлтэй байна');
      }
    }

    if (success) {
      navigate('/places');
    }
  };

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <h2 style={titleStyle}>
          {isLogin ? 'Нэвтрэх' : 'Бүртгүүлэх'}
        </h2>

        {error && (
          <div style={errorStyle}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={formStyle}>
          {!isLogin && (
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Нэр</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                style={inputStyle}
                placeholder="Нэрээ оруулна уу"
              />
            </div>
          )}

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Цахим шуудан</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={inputStyle}
              placeholder="цахим шуудан@жишээ.com"
            />
          </div>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Нууц үг</label>
            <div style={{ position: 'relative', width: '100%' }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Нууц үгээ оруулна уу"
                style={{
                  width: '100%',
                  padding: '0.75rem 2.5rem 0.75rem 0.75rem',
                  border: '1px solid #bdc3c7',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.5rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#7f8c8d',
                  padding: 0
                }}
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div style={inputGroupStyle}>
              <label style={labelStyle}>Нууц үг давтах</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem 2.5rem 0.75rem 0.75rem',
                    border: '1px solid #bdc3c7',
                    borderRadius: '4px',
                    fontSize: '1rem'
                  }}
                  placeholder="Нууц үгээ давтан оруулна уу"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{
                    position: 'absolute',
                    right: '0.5rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#7f8c8d'
                  }}
                >
                  {showConfirmPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                </button>
              </div>
            </div>
          )}

          <button type="submit" style={submitButtonStyle}>
            {isLogin ? 'Нэвтрэх' : 'Бүртгүүлэх'}
          </button>
        </form>

        <div style={switchStyle}>
          <button
            onClick={() => setIsLogin(!isLogin)}
            style={switchButtonStyle}
          >
            {isLogin
              ? 'Шинэ хэрэглэгч үү? Бүртгүүлэх'
              : 'Бүртгэлтэй хэрэглэгч үү? Нэвтрэх'
            }
          </button>
        </div>
      </div>
    </div>

  );

};


const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '60vh'
};

const formContainerStyle = {
  backgroundColor: 'white',
  padding: '2rem',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  width: '100%',
  maxWidth: '400px'
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '2rem',
  color: '#2c3e50'
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem'
};

const inputGroupStyle = {
  display: 'flex',
  flexDirection: 'column'
};

const labelStyle = {
  marginBottom: '0.5rem',
  fontWeight: 'bold',
  color: '#34495e'
};

const inputStyle = {
  padding: '0.75rem',
  border: '1px solid #bdc3c7',
  borderRadius: '4px',
  fontSize: '1rem'
};

const submitButtonStyle = {
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.75rem',
  border: 'none',
  borderRadius: '4px',
  fontSize: '1rem',
  cursor: 'pointer',
  marginTop: '1rem'
};

const errorStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  padding: '0.75rem',
  borderRadius: '4px',
  marginBottom: '1rem',
  textAlign: 'center'
};

const switchStyle = {
  textAlign: 'center',
  marginTop: '1rem'
};

const switchButtonStyle = {
  background: 'none',
  border: 'none',
  color: '#3498db',
  cursor: 'pointer',
  textDecoration: 'underline'
};

export default Authenticate;