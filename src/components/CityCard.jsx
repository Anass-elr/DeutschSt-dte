import React, { useState } from 'react';

const CityCard = ({ city }) => {
  const [readMore, setReadMore] = useState(false);

  // Icône précédente (compass) pour toutes les directions
  const positionIcon = 'fa-compass';

  return (
    <div className="city-card">
      <img 
        src={city.image} 
        alt={city.name} 
        className="city-image"
      />
      
      {/* Badge position - valeurs originales conservées */}
      <div className="city-position">
        <i className={`fas ${positionIcon} position-icon`}></i>
        <span>{city.position}</span>
      </div>
      
      <div className="city-content">
        {/* Nom de la ville avec icône */}
        <div className="city-header">
          <h3 className="city-name">
            <i className="fas fa-city name-icon"></i>
            {city.name}
          </h3>
        </div>
        
        {/* Région avec icône */}
        <div className="city-region-container">
          <i className="fas fa-map-marker-alt region-icon"></i>
          <span className="city-region">{city.region}</span>
        </div>
        
        {/* Description */}
        <p className="city-text">
          {readMore ? city.text : `${city.text.substring(0, 120)}...`}
        </p>
        
        {/* Bouton */}
        <div className="city-buttons">
          <button 
            className="read-more-btn" 
            onClick={() => setReadMore(!readMore)}
          >
            <i className={`fas ${readMore ? 'fa-chevron-up' : 'fa-chevron-down'} btn-icon`}></i>
            {readMore ? 'Weniger lesen' : 'Mehr lesen'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CityCard;