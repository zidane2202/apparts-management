'use client';

import Link from 'next/link';
import useStore from '../store/useStore';
import { useEffect } from 'react';

export default function Navbar() {
  const { user, logout } = useStore();

  // Hydratation manuelle
  useEffect(() => {
    useStore.persist.rehydrate();
  }, []);

  return (
    <nav style={{ background: '#2c3e50', padding: '1rem', color: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', textDecoration: 'none' }}>
          🏠 Immo-IA
        </Link>
        
        <div>
          <Link href="/" style={{ margin: '0 15px', color: '#ecf0f1', textDecoration: 'none' }}>Accueil</Link>
          <Link href="/chat" style={{ margin: '0 15px', color: '#ecf0f1', textDecoration: 'none' }}>Assistant IA</Link>
          
          {user ? (
            <span style={{ marginLeft: '15px' }}>
              👤 {user.username}
              <button onClick={logout} style={{ marginLeft: '10px', background: '#e74c3c', border: 'none', color: 'white', padding: '5px 10px', borderRadius: '4px', cursor:'pointer' }}>
                Déco
              </button>
            </span>
          ) : (
            <Link href="/login" style={{ marginLeft: '15px', background: '#27ae60', padding: '5px 10px', borderRadius: '4px', color: 'white', textDecoration: 'none' }}>
              Connexion
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}