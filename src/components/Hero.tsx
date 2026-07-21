import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image Parallax
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Text Entrance Animation
      gsap.from('.hero-text-line', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.2,
      });
      
      gsap.from('.hero-fade', {
        opacity: 0,
        duration: 1.5,
        delay: 1,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
        <img 
          ref={imageRef}
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop" 
          alt="Premium Real Estate" 
          className="w-full h-[120%] object-cover object-center -mt-[10%]"
        />
      </div>

      <div ref={textRef} className="relative z-20 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <div className="overflow-hidden mb-2">
          <p className="hero-text-line text-gold uppercase tracking-[0.3em] text-sm md:text-base font-medium mb-4">
            L'excellence immobilière
          </p>
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] mb-8 text-foreground">
          <div className="overflow-hidden">
            <span className="hero-text-line block">L'Art de Vivre</span>
          </div>
          <div className="overflow-hidden">
            <span className="hero-text-line block italic text-white/90">Sans Compromis</span>
          </div>
        </h1>
        
        <div className="overflow-hidden max-w-2xl mx-auto">
          <p className="hero-text-line text-lg md:text-xl text-white/70 font-light mb-12">
            Découvrez une collection exclusive de propriétés d'exception, où chaque détail incarne le summum du luxe et du raffinement.
          </p>
        </div>

        <div className="hero-fade">
          <a href="#catalog" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-gold hover:text-black transition-colors duration-500 font-medium tracking-wide uppercase text-sm">
            Découvrir nos biens exclusifs
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="hero-fade absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-white/40 uppercase tracking-widest text-[10px]">Découvrir</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
      </div>
    </section>
  );
}
