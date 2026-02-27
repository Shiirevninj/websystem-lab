import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const PlaceContext = createContext();

export const usePlace = () => {
  const context = useContext(PlaceContext);
  if (!context) throw new Error('usePlace must be used within PlaceProvider');
  return context;
};

export const PlaceProvider = ({ children }) => {
  const [places, setPlaces] = useState([]);
  const { tokens, refreshAccessToken } = useAuth();

  useEffect(() => {
    if (tokens.access_token) loadUserPlaces();
  }, [tokens.access_token]);

  // Places-г авах
  const loadUserPlaces = async () => {
    try {
      let res = await fetch('http://localhost:5000/api/places', {
        headers: { 'Authorization': `Bearer ${tokens.access_token}` }
      });

      // Token хугацаа дууссан бол refresh хийх
      if (res.status === 403) {
        const refreshed = await refreshAccessToken();
        if (!refreshed) return;
        res = await fetch('http://localhost:5000/api/places', {
          headers: { 'Authorization': `Bearer ${tokens.access_token}` }
        });
      }

      if (!res.ok) return console.error('Failed to load places');
      const data = await res.json();
      setPlaces(data);
    } catch (err) { console.error(err); }
  };

  const addPlace = async (newPlace) => {
    try {
      let res = await fetch('http://localhost:5000/api/places', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${tokens.access_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newPlace)
      });

      if (res.status === 403) { 
        const refreshed = await refreshAccessToken();
        if (!refreshed) return;
        res = await fetch('http://localhost:5000/api/places', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${tokens.access_token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(newPlace)
        });
      }

      if (!res.ok) { const err = await res.json(); alert(err.message); return; }
      await loadUserPlaces();
    } catch (err) { console.error(err); }
  };

  const updatePlace = async (placeId, updatedPlace) => {
    try {
      let res = await fetch(`http://localhost:5000/api/places/${placeId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${tokens.access_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedPlace)
      });

      if (res.status === 403) {
        const refreshed = await refreshAccessToken();
        if (!refreshed) return;
        res = await fetch(`http://localhost:5000/api/places/${placeId}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${tokens.access_token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updatedPlace)
        });
      }

      if (!res.ok) { const err = await res.json(); alert(err.message); return; }
      await loadUserPlaces();
    } catch (err) { console.error(err); }
  };

  const deletePlace = async (placeId) => {
    try {
      let res = await fetch(`http://localhost:5000/api/places/${placeId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${tokens.access_token}` }
      });

      if (res.status === 403) {
        const refreshed = await refreshAccessToken();
        if (!refreshed) return;
        res = await fetch(`http://localhost:5000/api/places/${placeId}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${tokens.access_token}` }
        });
      }

      if (!res.ok) { const err = await res.json(); alert(err.message); return; }
      await loadUserPlaces();
    } catch (err) { console.error(err); }
  };

  const getPlaceById = (placeId) => places.find(p => p._id === placeId);

  return (
    <PlaceContext.Provider value={{ places, addPlace, updatePlace, deletePlace, getPlaceById }}>
      {children}
    </PlaceContext.Provider>
  );
};
