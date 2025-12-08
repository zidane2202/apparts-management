'use client';

import { useEffect } from 'react';
import useStore from '../../../store/useStore';
import Link from 'next/link';
import Image from 'next/image'; // Import obligatoire

export default function FlatDetailsPage({ params }) {
  const { id } = params; 
  const { currentFlat, fetchFlatById, fetchApartments, apartments } = useStore();

  useEffect(() => {
    if (apartments.length === 0) {
      fetchApartments();
    }
  }, [apartments.length, fetchApartments]);

  useEffect(() => {
    if (id) {
      fetchFlatById(id);
    }
  }, [id, apartments, fetchFlatById]);

  if (!currentFlat) return <p style={{textAlign:'center', marginTop: 50}}>Chargement ou appartement introuvable...</p>;

  return (
    <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <Link href="/" style={{ color: '#7f8c8d', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>← Retour</Link>
      
      {/* Correction Image Next.js */}
      <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '8px', overflow: 'hidden', marginBottom: '20px' }}>
         <Image 
            src={currentFlat.image} 
            alt={currentFlat.title} 
            fill
            style={{ objectFit: 'cover' }} 
            priority
         />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ margin: '0 0 10px 0' }}>{currentFlat.title}</h1>
          <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>📍 {currentFlat.city}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <h2 style={{ color: '#2980b9', margin: 0 }}>{currentFlat.price}€ / nuit</h2>
          <button style={{ marginTop: '10px', background: '#27ae60', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', fontSize: '1rem', cursor: 'pointer' }}>
            Réserver
          </button>
        </div>
      </div>
      
      <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #eee' }} />
      
      <h3>Description</h3>
      <p style={{ lineHeight: '1.6', color: '#333' }}>
        {/* Correction de l'apostrophe ici : l'appartement -> l&apos;appartement */}
        Ceci est une description simulée pour l&apos;appartement situé à {currentFlat.city}. 
        Prochainement, cette description sera générée et optimisée par notre IA (Gemini) !
      </p>
    </div>
  );
}