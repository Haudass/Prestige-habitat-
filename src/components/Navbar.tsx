import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import AppointmentModal from './AppointmentModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
        scrolled ? 'bg-background/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gold flex items-center justify-center rounded-sm">
            <span className="text-black font-serif font-bold text-xl">P</span>
          </div>
          <span className="text-xl font-serif font-medium tracking-wide">
            Prestige <span className="text-gold">Habitat</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex gap-8 items-center">
          <Link to="/catalog" className="text-sm uppercase tracking-widest text-foreground/70 hover:text-gold transition-colors">Collection</Link>
          <Link to="/estimator" className="text-sm uppercase tracking-widest text-foreground/70 hover:text-gold transition-colors">Estimation</Link>
          <Link to="/philosophy" className="text-sm uppercase tracking-widest text-foreground/70 hover:text-gold transition-colors">Philosophie</Link>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 bg-gold text-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all hover:scale-105 duration-300 font-medium"
          >
            Contact Privé
          </button>
        </nav>

        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/5 p-6 flex flex-col gap-4">
          <Link to="/catalog" className="text-lg text-foreground hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Collection</Link>
          <Link to="/estimator" className="text-lg text-foreground hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Estimation</Link>
          <Link to="/philosophy" className="text-lg text-foreground hover:text-gold" onClick={() => setMobileMenuOpen(false)}>Philosophie</Link>
          <button onClick={() => { setMobileMenuOpen(false); setIsModalOpen(true); }} className="text-lg text-gold mt-4 text-left">Contact Privé</button>
        </div>
      )}
      
      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </header>
  );
}
