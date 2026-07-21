import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Square, ArrowRight } from 'lucide-react';
import { type Property, mockProperties } from '../lib/mockData';

export default function Collection() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProperties(mockProperties);
    setLoading(false);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      maximumFractionDigits: 0
    }).format(price).replace('F CFA', 'FCFA'); 
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 lg:px-8 bg-background relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4 block">Portefeuille</span>
          <h1 className="text-4xl md:text-6xl font-serif font-light text-white">La Collection</h1>
          <p className="mt-6 text-white/60 max-w-2xl font-light text-lg">
            Découvrez notre sélection exclusive de terrains, maisons et villas d'exception. 
            Des propriétés uniques qui redéfinissent l'art de vivre.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-t-2 border-gold rounded-full animate-spin"></div>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-32 border border-white/5 bg-white/[0.02]">
            <h3 className="text-2xl font-serif text-white/80 mb-4">Notre collection est en cours de mise à jour</h3>
            <p className="text-white/50 font-light max-w-md mx-auto">
              Nous préparons actuellement de nouveaux biens d'exception. 
              Revenez bientôt ou contactez-nous pour une recherche personnalisée.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <Link to={`/catalog/${property.id}`} key={property.id} className="group cursor-pointer bg-white/[0.02] border border-white/5 p-4 hover:border-gold/30 transition-all duration-500 block">
                <div className="relative aspect-[4/5] overflow-hidden mb-6">
                  {property.images && property.images.length > 0 ? (
                    <img 
                      src={property.images[0]} 
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-white/5 flex items-center justify-center">
                      <span className="text-white/20 font-serif">Aperçu indisponible</span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-4 py-2 text-xs uppercase tracking-widest text-gold border border-gold/20">
                    {property.location}
                  </div>
                </div>
                
                <h3 className="text-2xl font-serif text-white/90 mb-2 group-hover:text-gold transition-colors truncate">{property.title}</h3>
                <p className="text-gold font-medium mb-4">{formatPrice(property.price)}</p>
                
                <div className="flex gap-6 text-sm text-white/50 font-light border-t border-white/10 pt-4 mt-4">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-2">
                      <Bed size={16} className="text-gold/70" />
                      <span>{property.bedrooms}</span>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center gap-2">
                      <Bath size={16} className="text-gold/70" />
                      <span>{property.bathrooms}</span>
                    </div>
                  )}
                  {property.area > 0 && (
                    <div className="flex items-center gap-2">
                      <Square size={16} className="text-gold/70" />
                      <span>{property.area} m²</span>
                    </div>
                  )}
                </div>
                
                <div className="mt-6 flex items-center justify-between text-white/70 group-hover:text-gold transition-colors font-light text-sm uppercase tracking-widest">
                  <span>Découvrir</span>
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
