import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = textRef.current?.querySelectorAll('.char');
      
      if (chars) {
        gsap.from(chars, {
          opacity: 0,
          y: 20,
          rotateX: -90,
          stagger: 0.02,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            end: 'bottom 80%',
            scrub: 1,
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Split text for animation
  const text = "Nous ne vendons pas des mètres carrés. Nous orchestrons des modes de vie d'exception pour ceux qui refusent le compromis.";
  const words = text.split(' ').map((word, wordIndex) => (
    <span key={wordIndex} className="inline-block mr-3 mb-2">
      {word.split('').map((char, charIndex) => (
        <span key={charIndex} className="char inline-block opacity-100">{char}</span>
      ))}
    </span>
  ));

  return (
    <section ref={containerRef} className="py-40 px-6 lg:px-8 bg-[#020202] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <span className="text-gold uppercase tracking-[0.4em] text-xs font-semibold mb-12 block">Notre Philosophie</span>
        
        <h2 ref={textRef} className="text-3xl md:text-5xl lg:text-7xl font-serif font-light leading-tight text-white/90">
          {words}
        </h2>
        
        <div className="mt-20">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
            alt="Interior detail" 
            className="w-full max-w-3xl mx-auto h-[400px] object-cover grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
          />
        </div>
      </div>
    </section>
  );
}
