import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import AppointmentModal from './AppointmentModal';

export default function CTASection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="py-32 px-6 lg:px-8 bg-background relative overflow-hidden flex items-center justify-center border-t border-white/5">
        {/* Decorative lines */}
        <div className="absolute left-0 top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
            Prêt à découvrir <br />
            <span className="text-gold italic">l'inaccessible ?</span>
          </h2>
          
          <p className="text-white/60 mb-12 text-lg font-light max-w-2xl mx-auto">
            Rejoignez le cercle restreint de nos clients privilégiés et accédez à des propriétés d'une rareté exceptionnelle.
          </p>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="group inline-flex items-center justify-center gap-4 px-10 py-5 bg-gold text-black hover:bg-white transition-all duration-500 font-medium tracking-widest uppercase text-sm"
          >
            Prendre Rendez-vous
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
        </div>
      </section>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
