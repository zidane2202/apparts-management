'use client';

import { useState } from 'react';
import useStore from '../../store/useStore';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const login = useStore((state) => state.login);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulation de login
    login({ username: username, role: 'client' });
    router.push('/'); // Redirige vers l'accueil
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center' }}>Connexion</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Nom d'utilisateur" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
          required
        />
        <input 
          type="password" 
          placeholder="Mot de passe" 
          style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <button type="submit" style={{ padding: '10px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Se connecter
        </button>
      </form>
    </div>
  );
}