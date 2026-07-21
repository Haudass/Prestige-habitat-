import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card') as HTMLElement[];
      
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          pin: true,
          pinSpacing: false,
          // Fade out the previous card slightly
          animation: gsap.to(card, {
            opacity: i === cards.length - 1 ? 1 : 0,
            scale: i === cards.length - 1 ? 1 : 0.95,
            ease: 'none'
          }),
          scrub: true,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const protocols = [
    {
      step: '01',
      title: 'La Découverte',
      desc: 'Une rencontre confidentielle pour comprendre votre vision, vos exigences et votre style de vie. Nous définissons ensemble le cahier des charges de votre future acquisition.',
      img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop'
    },
    {
      step: '02',
      title: 'La Curation',
      desc: 'Notre réseau exclusif nous permet d\'accéder à des propriétés off-market. Nous sélectionnons avec une rigueur absolue les biens qui correspondent parfaitement à vos attentes.',
      img: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000&auto=format&fit=crop'
    },
    {
      step: '03',
      title: 'L\'Acquisition',
      desc: 'Des négociations menées dans la plus stricte confidentialité jusqu\'à la remise des clés. Notre conciergerie prend le relais pour votre installation.',
      img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop'
    }
  ];

  return (
    <section ref={containerRef} className="bg-background relative">
      <div className="absolute top-0 left-0 w-full h-[100vh] pointer-events-none flex items-center justify-center mix-blend-difference z-20">
        <h2 className="text-[15vw] font-serif font-bold text-white/10 opacity-30 whitespace-nowrap">LE PROTOCOLE</h2>
      </div>

      {protocols.map((p, i) => (
        <div key={i} className="protocol-card h-screen w-full relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black">
            <img src={p.img} alt={p.title} className="w-full h-full object-cover opacity-40 grayscale" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          </div>
          
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
            <div className="md:w-1/2">
              <span className="text-gold font-serif text-6xl md:text-8xl opacity-50 block mb-6">{p.step}</span>
              <h3 className="text-4xl md:text-6xl font-serif text-white mb-6">{p.title}</h3>
              <p className="text-white/70 text-lg font-light leading-relaxed max-w-md">
                {p.desc}
              </p>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
