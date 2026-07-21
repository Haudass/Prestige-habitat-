import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gold flex items-center justify-center rounded-sm">
                <span className="text-black font-serif font-bold text-xl">P</span>
              </div>
              <span className="text-xl font-serif font-medium tracking-wide">
                Prestige <span className="text-gold">Habitat</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm max-w-sm font-light leading-relaxed">
              L'excellence dans l'immobilier de prestige. Une approche confidentielle pour des propriétés d'exception à travers le monde.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-serif mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-sm text-white/50 font-light">
              <li><Link to="/catalog" className="hover:text-gold transition-colors">La Collection</Link></li>
              <li><Link to="/philosophy" className="hover:text-gold transition-colors">Notre Philosophie</Link></li>
              <li><Link to="/estimator" className="hover:text-gold transition-colors">Estimation Privée</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-serif mb-6 uppercase tracking-widest text-sm">Bureaux</h4>
            <ul className="space-y-4 text-sm text-white/50 font-light mb-8">
              <li>Abidjan - Cocody Ambassades</li>
              <li>Cotonou - Haie Vive</li>
              <li>Aboisso - Centre</li>
              <li>Bonoua - Quartier Résidentiel</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif mb-6 uppercase tracking-widest text-sm">Contact Privé</h4>
            <ul className="space-y-4 text-sm text-white/50 font-light">
              <li>
                <a href="mailto:contact@prestige-habitat.com" className="hover:text-gold transition-colors flex items-center gap-2">
                  <span>Email : contact@prestige-habitat.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/2290151228271" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                  <span>WhatsApp : +229 01 51 22 82 71</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/2250778117234" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors flex items-center gap-2">
                  <span>WhatsApp : +225 07 78 11 72 34</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6 text-xs text-white/40 uppercase tracking-wider">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs text-white/40 uppercase tracking-widest">Système Opérationnel</span>
          </div>
          
          <div className="text-xs text-white/40 uppercase tracking-wider">
            &copy; {new Date().getFullYear()} Prestige Habitat. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
