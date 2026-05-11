import { useState, useEffect } from 'react';
import defaultProperties from '../data/defaultProperties';

const STORAGE_KEY = 'dream-home-builder-properties';

export default function useProperties() {
  const [properties, setProperties] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge: keep defaults and add user properties
        const userProps = parsed.filter(p => !p.isDefault);
        const defaultIds = defaultProperties.map(p => p.id);
        const storedDefaults = parsed.filter(p => p.isDefault);
        // Use stored defaults (they may have updated status) or fall back to original defaults
        const mergedDefaults = defaultProperties.map(dp => {
          const stored = storedDefaults.find(sp => sp.id === dp.id);
          return stored || dp;
        });
        return [...mergedDefaults, ...userProps];
      }
      return defaultProperties;
    } catch {
      return defaultProperties;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  }, [properties]);

  const addProperty = (property) => {
    const newProperty = {
      ...property,
      id: `user-${Date.now()}`,
      isDefault: false,
    };
    setProperties(prev => [newProperty, ...prev]);
    return newProperty;
  };

  const deleteProperty = (id) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  const markAsSold = (id) => {
    setProperties(prev =>
      prev.map(p => (p.id === id ? { ...p, status: 'Sold' } : p))
    );
  };

  const markAsAvailable = (id) => {
    setProperties(prev =>
      prev.map(p => (p.id === id ? { ...p, status: 'Available' } : p))
    );
  };

  return {
    properties,
    addProperty,
    deleteProperty,
    markAsSold,
    markAsAvailable,
  };
}
