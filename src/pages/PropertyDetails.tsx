import { useParams, Link } from 'react-router-dom';
import { mockProperties } from '../lib/mockData';
import { Bed, Bath, Square, ArrowLeft, Send } from 'lucide-react';
import { useState } from 'react';

export default function PropertyDetails() {
  const { id } = useParams();
  const property = mockProperties.find(p => p.id === id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!property) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl text-white font-serif mb-4">Propriété introuvable</h1>
        <Link to="/catalog" className="text-gold uppercase tracking-widest text-sm hover:underline">
          Retour à la collection
        </Link>
      </div>
    );
  }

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
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-background relative">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <Link to="/catalog" className="inline-flex items-center gap-2 text-white/50 hover:text-gold uppercase tracking-widest text-xs mb-10 transition-colors">
          <ArrowLeft size={14} /> Retour à la collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Photos */}
          <div className="space-y-6">
            {property.images && property.images.length > 0 ? (
              <>
                <div className="aspect-[4/3] w-full overflow-hidden border border-white/10">
                  <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {property.images.slice(1).map((img, index) => (
                    <div key={index} className="aspect-[4/3] w-full overflow-hidden border border-white/10">
                      <img src={img} alt={`${property.title} ${index + 2}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="aspect-[4/3] w-full bg-white/5 flex items-center justify-center border border-white/10">
                <span className="text-white/20 font-serif">Aucune image disponible</span>
              </div>
            )}
          </div>

          {/* Details & Form */}
          <div>
            <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4 block">{property.location}</span>
            <h1 className="text-4xl md:text-5xl font-serif font-light text-white mb-6">{property.title}</h1>
            <p className="text-2xl text-gold font-medium mb-10">{formatPrice(property.price)}</p>

            <div className="flex flex-wrap gap-6 md:gap-10 text-white/70 font-light border-y border-white/10 py-6 mb-10">
              {property.bedrooms > 0 && (
                <div className="flex items-center gap-3">
                  <Bed size={24} className="text-gold/70" />
                  <span className="text-lg">{property.bedrooms} Ch.</span>
                </div>
              )}
              {property.bathrooms > 0 && (
                <div className="flex items-center gap-3">
                  <Bath size={24} className="text-gold/70" />
                  <span className="text-lg">{property.bathrooms} Sdb.</span>
                </div>
              )}
              {property.area > 0 && (
                <div className="flex items-center gap-3">
                  <Square size={24} className="text-gold/70" />
                  <span className="text-lg">{property.area} m²</span>
                </div>
              )}
            </div>

            <div className="text-white/70 font-light leading-relaxed mb-16">
              <p>{property.description}</p>
            </div>

            {/* CTA Form */}
            <div className="bg-white/[0.02] border border-white/10 p-8">
              <h3 className="text-2xl font-serif text-white mb-6">Demander un devis / Prendre rendez-vous</h3>
              
              {isSubmitted ? (
                <div className="text-center py-10">
                  <h4 className="text-gold text-xl font-serif mb-2">Demande envoyée</h4>
                  <p className="text-white/50 text-sm">Un conseiller Prestige Habitat vous recontactera sous 24h.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/50">Nom</label>
                      <input type="text" required className="w-full bg-black/50 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/50">Téléphone</label>
                      <input type="tel" required className="w-full bg-black/50 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Email</label>
                    <input type="email" required className="w-full bg-black/50 border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors" />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full mt-4 flex items-center justify-center gap-3 px-8 py-4 bg-gold text-black text-sm uppercase tracking-widest hover:bg-gold-light transition-all duration-300 font-medium">
                    {isSubmitting ? 'Envoi en cours...' : (
                      <>Demander un rendez-vous <Send size={16} /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
