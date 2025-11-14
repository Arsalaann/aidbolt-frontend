// context/LocationContext.js
import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LocationsContext = createContext();

export const LocationsProvider = ({ children }) => {
  // locations[0] = current location
  // others = saved locations
  const [locations, setLocations] = useState([{ name: null, range: 5 }]);

  // Load saved locations from storage
  useEffect(() => {
    (async () => {
      try {
        const storedLocations = await AsyncStorage.getItem('savedLocations');
        if (storedLocations) {
          const parsed = JSON.parse(storedLocations);
          // First item = current location placeholder
          setLocations([{ name: '', range: null }, ...parsed]);
        }
      } catch (error) {
        console.error('Failed to load locations:', error);
      }
    })();
  }, []);

  // Save only saved locations (not current)
  useEffect(() => {
    (async () => {
      try {
        const saved = JSON.stringify(locations.slice(1));
        await AsyncStorage.setItem('savedLocations', saved);
      } catch (error) {
        console.error('Failed to save locations:', error);
      }
    })();
  }, [locations]);

  // Update current location (index 0)
  const setCurrentLocation = (name) => {
    setLocations((prev) => {
      const updated = [...prev];
      updated[0] = { ...updated[0], name };
      return updated;
    });
  };

  // Add a new saved location
  const addLocation = (name, range = null) => {
    setLocations((prev) => [...prev, { name, range }]);
  };

  // Remove a saved location (ignore current location)
  const removeLocation = (index) => {
    if (index === 0) return;
    setLocations((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <LocationsContext.Provider
      value={{
        locations,
        setCurrentLocation,
        addLocation,
        removeLocation,
        setLocations,
      }}
    >
      {children}
    </LocationsContext.Provider>
  );
};
