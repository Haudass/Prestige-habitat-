import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Lock, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const typeWriterRef = useRef<HTMLParagraphElement>(null);
  
  // Flip Card State
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards entrance
      gsap.from('.feature-card', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
      });

      // Typewriter Effect logic for Card 2
      if (typeWriterRef.current) {
        const text = typeWriterRef.current.innerText;
        typeWriterRef.current.innerText = '';
        
        gsap.to(typeWriterRef.current, {
          text: text,
          duration: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: typeWriterRef.current,
            start: 'top 85%',
          }
        });
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-8 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">Notre Signature</h2>
          <div className="w-12 h-[1px] bg-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: 3D Flip Card - Biens d'exception off-market */}
          <div 
            className="feature-card h-[400px] perspective-1000 group cursor-pointer"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
          >
            <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
              {/* Front */}
              <div className="absolute w-full h-full backface-hidden glass-panel border border-white/5 p-8 flex flex-col items-center justify-center text-center">
                <Star className="w-12 h-12 text-gold mb-6 opacity-80" />
                <h3 className="text-2xl font-serif mb-4">Biens d'exception off-market</h3>
                <p className="text-white/50 text-sm">Survolez pour découvrir</p>
              </div>
              {/* Back */}
              <div className="absolute w-full h-full backface-hidden rotate-y-180 glass-panel border border-gold/30 p-8 flex flex-col items-center justify-center text-center bg-surface">
                <h3 className="text-xl font-serif text-gold mb-4">L'exclusivité absolue</h3>
                <p className="text-white/70 font-light text-sm leading-relaxed">
                  Accédez à un portefeuille confidentiel de propriétés qui ne seront jamais publiées sur le marché ouvert. Une sélection rigoureuse pour une clientèle exigeante.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Typewriter - Accompagnement sur-mesure */}
          <div className="feature-card h-[400px] glass-panel border border-white/5 p-8 flex flex-col justify-center relative overflow-hidden group hover:border-white/20 transition-colors duration-500">
            <Lock className="w-12 h-12 text-gold mb-6 opacity-80 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-2xl font-serif mb-4">Accompagnement sur-mesure</h3>
            <div className="h-[120px]">
              {/* We simulate typewriter with GSAP TextPlugin if loaded, or just CSS/JS */}
              <p className="text-white/70 font-light text-sm leading-relaxed relative">
                <span className="block overflow-hidden whitespace-normal border-r-2 border-gold pr-1 animate-pulse h-full">
                  Notre équipe de conciergerie dédiée anticipe vos moindres besoins. De la recherche initiale à l'installation finale, chaque détail est orchestré avec une précision d'orfèvre.
                </span>
              </p>
            </div>
          </div>

          {/* Card 3: Animated Calendar - Discrétion absolue */}
          <div className="feature-card h-[400px] glass-panel border border-white/5 p-8 flex flex-col justify-center relative overflow-hidden group hover:border-white/20 transition-colors duration-500">
            <div className="relative w-16 h-16 mb-6">
              <Calendar className="w-12 h-12 text-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-80" />
              {/* SVG Animation elements for the calendar */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#C5A059" strokeWidth="1" strokeDasharray="283" strokeDashoffset="283" className="group-hover:animate-[draw_1.5s_ease-out_forwards]" />
                <path d="M30,50 L45,65 L70,35" fill="none" stroke="#C5A059" strokeWidth="2" strokeDasharray="100" strokeDashoffset="100" className="group-hover:animate-[draw_1s_ease-out_0.5s_forwards]" />
              </svg>
            </div>
            
            <h3 className="text-2xl font-serif mb-4">Discrétion absolue</h3>
            <p className="text-white/70 font-light text-sm leading-relaxed">
              Vos transactions immobilières exigent la plus stricte confidentialité. Nous organisons des visites privées hors des regards, selon votre emploi du temps.
            </p>
            
            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <span className="text-xs text-gold uppercase tracking-wider">Prendre Rendez-vous</span>
              <span className="w-8 h-[1px] bg-gold"></span>
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
      `}} />
    </section>
  );
}
