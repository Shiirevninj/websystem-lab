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
    const { user } = useAuth();

    useEffect(() => {
        if (user) loadUserPlaces();
    }, [user]);

    const loadUserPlaces = async () => {
        try {
            const res = await fetch(`http://localhost:5000/api/places/${user.id}`);
            const data = await res.json();
            setPlaces(data);
        } catch (err) {
            console.error(err);
        }
    };

    const addPlace = async (newPlace) => {
        try {
            await fetch('http://localhost:5000/api/places', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...newPlace, userId: user.id })
            });
            await loadUserPlaces();
        } catch (err) {
            console.error(err);
        }
    };

    const updatePlace = async (placeId, updatedPlace) => {
        try {
            await fetch(`http://localhost:5000/api/places/${placeId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedPlace)
            });
            await loadUserPlaces();
        } catch (err) {
            console.error(err);
        }
    };

    const deletePlace = async (placeId) => {
        try {
            await fetch(`http://localhost:5000/api/places/${placeId}`, { method: 'DELETE' });
            await loadUserPlaces();
        } catch (err) {
            console.error(err);
        }
    };

    const getPlaceById = (placeId) => places.find(p => p.id === placeId);

    return (
        <PlaceContext.Provider value={{ places, addPlace, updatePlace, deletePlace, getPlaceById }}>
            {children}
        </PlaceContext.Provider>
    );
};
