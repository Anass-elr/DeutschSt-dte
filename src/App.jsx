import React, { useState, useEffect } from 'react';
import Cities from './components/Cities';
import './App.css';

function App() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await fetch('https://69282fa2b35b4ffc50149129.mockapi.io/api/cities/cities');
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        } 
       //console.log('Réponse reçue du serveur:', response);
        
        const data = await response.json();
       // console.log('Données des villes chargées:', data);
        setCities(data);
        setLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des villes:', error);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchCities();
  }, []);

  if (error) {
    return (
      <div className="error-container">
        <h2>Erreur de chargement</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Réessayer</button>
      </div>
    );
  }

  return (
    <div className="App">
      <Cities cities={cities} loading={loading} />
    </div>
  );
}

export default App;
