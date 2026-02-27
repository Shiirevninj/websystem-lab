import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { usePlace } from '../context/PlaceContext';

const PlaceForm = () => {
  const { addPlace, updatePlace, getPlaceById, deletePlace } = usePlace();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    address: '',
    description: '',
    image: '',
    latitude: '',
    longitude: ''
  });

  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const place = getPlaceById(id);
      if (place) {
        setFormData(place);
      } else {
        navigate('/places');
      }
    }
  }, [isEdit, id, getPlaceById, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.title.trim()) {
      return 'Гарчиг оруулна уу';
    }
    if (!formData.address.trim()) {
      return 'Хаяг оруулна уу';
    }
    if (formData.image && !isValidUrl(formData.image)) {
      return 'Зургийн URL буруу байна';
    }
    return '';
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const placeData = {
      ...formData,
      latitude: formData.latitude ? parseFloat(formData.latitude) : null,
      longitude: formData.longitude ? parseFloat(formData.longitude) : null
    };

    if (isEdit) {
      updatePlace(id, placeData);
    } else {
      addPlace(placeData);
    }

    navigate('/places');
  };

  const handleDelete = () => {
    if (window.confirm('Та энэ газрыг устгахдаа итгэлтэй байна уу?')) {
      deletePlace(id);
      navigate('/places');
    }
  };

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <h1 style={titleStyle}>
          {isEdit ? 'Газрын мэдээлэл засах' : 'Шинэ газар нэмэх'}
        </h1>

        {error && (
          <div style={errorStyle}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Гарчиг *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Газрын гарчиг"
              required
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Хаяг *</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              style={inputStyle}
              placeholder="Газрын хаяг"
              required
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Тайлбар</label>
            <div style={textareaContainerStyle}>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                style={textareaStyle}
                placeholder="Газрын тайлбар"
                rows="5"
              />
            </div>
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Зургийн URL</label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              style={inputStyle}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div style={buttonGroupStyle}>
            <button type="submit" style={submitButtonStyle}>
              {isEdit ? 'Шинэчлэх' : 'Нэмэх'}
            </button>

            {isEdit && (
              <button
                type="button"
                onClick={handleDelete}
                style={deleteButtonStyle}
              >
                Устгах
              </button>
            )}

            <button
              type="button"
              onClick={() => navigate('/places')}
              style={cancelButtonStyle}
            >
              Цуцлах
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
};

const formContainerStyle = {
  maxWidth: '600px',
  margin: '0 auto'
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '2rem',
  color: '#2c3e50'
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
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

const textareaContainerStyle = {
  border: '1px solid #bdc3c7',
  borderRadius: '4px',
  overflow: 'hidden'
};

const textareaStyle = {
  width: '100%',
  padding: '0.75rem',
  border: 'none',
  fontSize: '1rem',
  resize: 'none',
  fontFamily: 'inherit',
  lineHeight: '1.5',
  minHeight: '120px',
  maxHeight: '120px',
  overflowY: 'auto',
  outline: 'none'
};

const buttonGroupStyle = {
  display: 'flex',
  gap: '1rem',
  justifyContent: 'center'
};

const submitButtonStyle = {
  backgroundColor: '#27ae60',
  color: 'white',
  padding: '0.75rem 2rem',
  border: 'none',
  borderRadius: '4px',
  fontSize: '1rem',
  cursor: 'pointer'
};

const deleteButtonStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  padding: '0.75rem 2rem',
  border: 'none',
  borderRadius: '4px',
  fontSize: '1rem',
  cursor: 'pointer'
};

const cancelButtonStyle = {
  backgroundColor: '#95a5a6',
  color: 'white',
  padding: '0.75rem 2rem',
  border: 'none',
  borderRadius: '4px',
  fontSize: '1rem',
  cursor: 'pointer'
};

const errorStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  padding: '0.75rem',
  borderRadius: '4px',
  marginBottom: '1rem',
  textAlign: 'center'
};

export default PlaceForm;