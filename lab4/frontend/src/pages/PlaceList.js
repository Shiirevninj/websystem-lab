import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePlace } from '../context/PlaceContext';

const PlaceList = () => {
  const { places, deletePlace } = usePlace();
  const [expandedPlaceId, setExpandedPlaceId] = useState(null);

  const toggleExpand = (placeId) => {
    if (expandedPlaceId === placeId) {
      setExpandedPlaceId(null);
    } else {
      setExpandedPlaceId(placeId);
    }
  };

  const handleDelete = (placeId, e) => {
    e.stopPropagation();
    if (window.confirm('Та энэ газрыг устгахдаа итгэлтэй байна уу?')) {
      deletePlace(placeId);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Миний газрууд</h1>
        <Link to="/places/new" style={addButtonStyle}>
          Шинэ газар нэмэх
        </Link>
      </div>

      {places.length === 0 ? (
        <div style={emptyStateStyle}>
          <p>Та одоогоор ямар ч газар нэмээгүй байна</p>
          <Link to="/places/new" style={primaryButtonStyle}>
            Эхний газар нэмэх
          </Link>
        </div>
      ) : (
        <div style={listStyle}>
          {places.map(place => (
            <div
              key={place.id}
              style={expandedPlaceId === place.id ? expandedCardStyle : cardStyle}
              onClick={() => toggleExpand(place.id)}
            >
              {/* Зураг */}
              {place.image && (
                <img
                  src={place.image}
                  alt={place.title}
                  style={expandedPlaceId === place.id ? smallImageStyle : largeImageStyle}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}

              {/* Гарчиг ба дэлгэрэнгүй */}
              <div style={cardContentStyle}>
                <h3 style={placeTitleStyle}>{place.title}</h3>

                {expandedPlaceId === place.id && (
                  <div style={detailsStyle}>
                    <div style={detailItemStyle}>
                      <strong>Хаяг:</strong> {place.address}
                    </div>

                    {place.description && (
                      <div style={detailItemStyle}>
                        <strong>Тайлбар:</strong> {place.description}
                      </div>
                    )}

                    {place.latitude && place.longitude && (
                      <div style={detailItemStyle}>
                        <strong>Байршил:</strong> {place.latitude}, {place.longitude}
                      </div>
                    )}
                    <div style={buttonGroupStyle}>
                      <Link
                        to={`/places/${place.id}`}
                        style={editButtonStyle}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Засах
                      </Link>
                      <button
                        onClick={(e) => handleDelete(place.id, e)}
                        style={deleteButtonStyle}
                      >
                        Устгах
                      </button>
                    </div>
                  </div>
                )}
                {expandedPlaceId !== place.id && (
                  <div style={expandHintStyle}>
                    Дэлгэрэнгүй мэдээллийг харахын тулд дарна уу
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem'
};

const titleStyle = {
  color: '#2c3e50',
  fontSize: '2rem'
};

const addButtonStyle = {
  backgroundColor: '#27ae60',
  color: 'white',
  padding: '0.75rem 1.5rem',
  textDecoration: 'none',
  borderRadius: '4px',
  fontWeight: 'bold'
};

const emptyStateStyle = {
  textAlign: 'center',
  padding: '4rem 0',
  color: '#7f8c8d',
  fontSize: '1.2rem'
};

const primaryButtonStyle = {
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.75rem 1.5rem',
  textDecoration: 'none',
  borderRadius: '4px',
  marginTop: '1rem',
  display: 'inline-block',
  fontSize: '1.1rem'
};

const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
};

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  overflow: 'hidden',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  border: '1px solid #e0e0e0',
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1.5rem',
  padding: '1rem'
};

const expandedCardStyle = {
  ...cardStyle,
  boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  transform: 'translateY(-5px)'
};

const largeImageStyle = {
  width: '600px',
  height: '300px',
  objectFit: 'cover',
  borderRadius: '8px',
  flexShrink: 0,
  transition: 'all 0.3s ease'
};

const smallImageStyle = {
  width: '200px',
  height: '300px',
  objectFit: 'cover',
  borderRadius: '8px',
  flexShrink: 0,
  transition: 'all 0.3s ease'
};


const cardContentStyle = {
  padding: '1.5rem',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between'

};

const placeTitleStyle = {
  margin: '0 0 1rem 0',
  color: '#2c3e50',
  fontSize: '1.3rem',
  fontWeight: '600'
};

const detailsStyle = {
  borderTop: '2px solid #ecf0f1',
  paddingTop: '1rem',
  marginTop: '1rem'
};

const detailItemStyle = {
  marginBottom: '0.75rem',
  lineHeight: '1.5',
  color: '#34495e',
  fontSize: '1rem'
};

const expandHintStyle = {
  fontSize: '0.9rem',
  color: '#3498db',
  textAlign: 'center',
  padding: '0.75rem',
  border: '2px dashed #3498db',
  borderRadius: '8px',
  marginTop: '0.5rem',
  backgroundColor: '#f8f9fa',
  fontWeight: '500'
};

const buttonGroupStyle = {
  display: 'flex',
  gap: '0.75rem',
  marginTop: '1.5rem'
};

const editButtonStyle = {
  backgroundColor: '#3498db',
  color: 'white',
  padding: '0.75rem 1rem',
  textDecoration: 'none',
  borderRadius: '6px',
  fontSize: '1rem',
  flex: 1,
  textAlign: 'center',
  fontWeight: '500',
  transition: 'background-color 0.3s'
};

const deleteButtonStyle = {
  backgroundColor: '#e74c3c',
  color: 'white',
  padding: '0.75rem 1rem',
  border: 'none',
  borderRadius: '6px',
  fontSize: '1rem',
  cursor: 'pointer',
  flex: 1,
  fontWeight: '500',
  transition: 'background-color 0.3s'
};

export default PlaceList;