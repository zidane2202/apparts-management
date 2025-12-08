import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './globals.css'; // Assure-toi d'avoir un fichier CSS basique ou supprime la ligne

export const metadata = {
  title: 'Immo-IA',
  description: 'Application de location intelligente',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: 'sans-serif', backgroundColor: '#f4f6f7' }}>
        <Navbar />
        <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', minHeight: '80vh' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}