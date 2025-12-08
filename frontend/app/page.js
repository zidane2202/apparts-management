'use client';

import { useEffect } from 'react';
import useStore from '../store/useStore';
import FlatCard from '../components/FlatCard';

export default function HomePage() {
  const { apartments, fetchApartments, isLoading } = useStore();

  useEffect(() => {
    fetchApartments(); 
  }, [fetchApartments]); // <--- AJOUT ICI

  return (
    <div>
      <h1>🏠 Nos Dernières Locations</h1>
      {isLoading ? (
        <p>Chargement des appartements...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {apartments.map((apt) => (
            <FlatCard key={apt.id} flat={apt} />
          ))}
        </div>
      )}
    </div>
  );
}