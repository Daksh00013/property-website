import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyListings from './components/PropertyListings';
import AddProperty from './components/AddProperty';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useProperties from './hooks/useProperties';

export default function App() {
  const { properties, addProperty, deleteProperty, markAsSold, markAsAvailable } = useProperties();
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogout = () => {
    setIsAdmin(false);
    toast.success('Logged out successfully', { icon: '🔒', style: { background: '#1A1A25', color: '#fff', border: '1px solid rgba(0,102,255,0.3)' } });
  };

  return (
    <div className="min-h-screen bg-surface text-white">
      <Toaster position="top-right" />
      {/* Floating particles */}
      <div className="particles-bg">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${10 + Math.random() * 20}s`,
            animationDelay: `${Math.random() * 10}s`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
          }} />
        ))}
      </div>

      <Navbar isAdmin={isAdmin} onLogin={setIsAdmin} onLogout={handleLogout} />
      <main className="relative z-10">
        <Hero isAdmin={isAdmin} />
        <div className="py-10"><div className="luxury-line max-w-2xl mx-auto" /></div>
        <PropertyListings
          properties={properties}
          onDelete={deleteProperty}
          onMarkSold={markAsSold}
          onMarkAvailable={markAsAvailable}
          isAdmin={isAdmin}
        />
        {isAdmin && (
          <>
            <div className="py-10"><div className="luxury-line max-w-2xl mx-auto" /></div>
            <AddProperty onAdd={addProperty} />
          </>
        )}
        <div className="py-10"><div className="luxury-line max-w-2xl mx-auto" /></div>
        <About />
        <div className="py-10"><div className="luxury-line max-w-2xl mx-auto" /></div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
