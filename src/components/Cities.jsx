import React from 'react';
import CityCard from './CityCard';

const Cities = ({ cities, loading }) => {
  if (loading) {
    return (
      <div className="cities-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
        </div>
        <p>Chargement des villes allemandes...</p>
      </div>
    );
  }

  return (
    <div className="cities-container">
      <h2 className="cities-title">Deutsche Städte</h2>
      <p className="cities-subtitle">
        Entdecken Sie die schönsten Städte Deutschlands
      </p>
      
      {cities.length === 0 ? (
        <div className="no-data">
          <p>Aucune ville à afficher pour le moment.</p>
        </div>
      ) : (
        <div className="cities-grid">
          {cities.map((city) => (
            <CityCard key={city.id || city.name} city={city} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Cities;