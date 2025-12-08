import Link from 'next/link';
import Image from 'next/image';

export default function FlatCard({ flat }) {
  return (
    <div className="card" style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', background: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
      {/* Container avec position relative obligatoire pour Image fill */}
      <div style={{ position: 'relative', width: '100%', height: '200px' }}>
        <Image 
          src={flat.image} 
          alt={flat.title} 
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: 'cover' }} 
          priority={false}
        />
      </div>
      <div style={{ padding: '15px' }}>
        <h3 style={{ margin: '0 0 10px 0' }}>{flat.title}</h3>
        <p style={{ color: '#7f8c8d', margin: '0' }}>📍 {flat.city}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2980b9' }}>{flat.price}€ / nuit</span>
          <Link href={`/flats/${flat.id}`}>
            <button style={{ background: '#2980b9', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
              Voir
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}