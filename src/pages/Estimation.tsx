import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Estimation() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [estimationResult, setEstimationResult] = useState<{ min: number; max: number } | null>(null);
  const [userEmail, setUserEmail] = useState('');

  // Form states
  const [type, setType] = useState('');
  const [locality, setLocality] = useState('');
  const [surface, setSurface] = useState('');

  const calculateEstimation = () => {
    const area = parseFloat(surface);
    if (isNaN(area)) return { min: 0, max: 0 };

    let basePricePerSqm = 0;
    switch (type) {
      case 'terrain': basePricePerSqm = 10000; break;
      case 'maison': basePricePerSqm = 200000; break;
      case 'villa': basePricePerSqm = 350000; break;
      case 'appartement': basePricePerSqm = 250000; break;
      default: basePricePerSqm = 200000;
    }

    let locationMultiplier = 1;
    switch (locality) {
      case 'abidjan': locationMultiplier = 1.5; break;
      case 'cotonou': locationMultiplier = 1.0; break;
      case 'aboisso': locationMultiplier = 0.7; break;
      case 'bonoua': locationMultiplier = 0.8; break;
      default: locationMultiplier = 1;
    }

    const exactValue = area * basePricePerSqm * locationMultiplier;
    return {
      min: exactValue * 0.9,
      max: exactValue * 1.15
    };
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      maximumFractionDigits: 0
    }).format(price).replace('F CFA', 'FCFA');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const result = calculateEstimation();
    
    // Simulate API call and email sending
    setTimeout(() => {
      setEstimationResult(result);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 lg:px-8 bg-background relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4 block">Service Exclusif</span>
          <h1 className="text-4xl md:text-5xl font-serif font-light text-white mb-6">Estimation Privée</h1>
          <p className="text-white/60 max-w-2xl mx-auto font-light text-lg">
            Confiez-nous l'évaluation de votre bien. Nos experts en immobilier de prestige 
            vous fourniront une estimation précise et confidentielle.
          </p>
        </div>

        {isSubmitted ? (
          <div className="bg-white/[0.02] border border-white/5 p-8 md:p-12 text-center animate-in fade-in duration-700">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-green-500" />
            </div>
            <h3 className="text-3xl font-serif text-white mb-2">Estimation Calculée</h3>
            <p className="text-white/50 font-light mb-8">
              Un email contenant tous les détails a été envoyé automatiquement à <span className="text-white font-medium">{userEmail}</span>
            </p>

            <div className="bg-black/40 border border-white/10 p-8 rounded-sm max-w-lg mx-auto backdrop-blur-sm">
              <p className="text-xs uppercase tracking-widest text-gold mb-2">Fourchette Estimée (Fictive)</p>
              <p className="text-2xl md:text-3xl font-serif text-white mb-4">
                {estimationResult ? `${formatPrice(estimationResult.min)} - ${formatPrice(estimationResult.max)}` : 'N/A'}
              </p>
              <div className="flex justify-between items-center text-sm text-white/50 border-t border-white/5 pt-4">
                <span className="capitalize">{type} • {locality}</span>
                <span>{surface} m²</span>
              </div>
            </div>

            <button 
              onClick={() => setIsSubmitted(false)}
              className="mt-12 text-sm text-white/50 hover:text-gold uppercase tracking-widest transition-colors underline underline-offset-4"
            >
              Faire une nouvelle estimation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white/[0.02] border border-white/5 p-8 md:p-12 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Type de bien */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 block">Type de bien</label>
                <select 
                  required
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-black/50 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                >
                  <option value="" disabled>Sélectionnez un type</option>
                  <option value="terrain">Terrain</option>
                  <option value="maison">Maison</option>
                  <option value="villa">Villa</option>
                  <option value="appartement">Appartement</option>
                </select>
              </div>

              {/* Localité */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 block">Localité</label>
                <select 
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full bg-black/50 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                >
                  <option value="" disabled>Sélectionnez une ville</option>
                  <option value="abidjan">Abidjan</option>
                  <option value="cotonou">Cotonou</option>
                  <option value="aboisso">Aboisso</option>
                  <option value="bonoua">Bonoua</option>
                </select>
              </div>

              {/* Surface */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs uppercase tracking-widest text-white/50 block">Surface (en m²)</label>
                <input 
                  type="number"
                  min="1"
                  required
                  value={surface}
                  onChange={(e) => setSurface(e.target.value)}
                  placeholder="Ex: 500"
                  className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors placeholder:text-white/20"
                />
              </div>

              {/* Nom */}
              <div className="space-y-2 md:col-span-2 mt-4">
                <h4 className="text-gold font-serif text-xl mb-4 border-b border-white/5 pb-4">Vos coordonnées</h4>
                <label className="text-xs uppercase tracking-widest text-white/50 block mt-6">Nom complet</label>
                <input 
                  type="text"
                  required
                  placeholder="Jean Dupont"
                  className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors placeholder:text-white/20"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 block">Email</label>
                <input 
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="jean@exemple.com"
                  className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors placeholder:text-white/20"
                />
              </div>

              {/* Téléphone */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50 block">Téléphone</label>
                <input 
                  type="tel"
                  required
                  placeholder="+225 01 23 45 67 89"
                  className="w-full bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors placeholder:text-white/20"
                />
              </div>
            </div>

            <div className="pt-8 text-center">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto inline-flex justify-center items-center gap-3 px-10 py-4 bg-gold text-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all hover:scale-105 duration-300 font-medium disabled:opacity-70 disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>Calcul et Envoi en cours...</>
                ) : (
                  <>
                    Demander l'estimation <Send size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
