import Philosophy from '../components/Philosophy';

export default function PhilosophyPage() {
  return (
    <div className="min-h-screen pt-20 bg-[#020202]">
      {/* Hero Philosophy Section */}
      <Philosophy />

      {/* Extended Philosophy Text */}
      <section className="py-20 px-6 lg:px-8 bg-background relative border-t border-white/5">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-white/70 font-light leading-relaxed space-y-8 text-lg">
          <p>
            Depuis notre création, Prestige Habitat s'est imposé comme la référence incontournable de l'immobilier haut de gamme. 
            Notre approche ne se limite pas à la simple transaction : nous sommes des artisans de votre cadre de vie. 
            Chaque propriété que nous sélectionnons raconte une histoire, reflète une ambition et incarne une vision de l'excellence.
          </p>
          <p>
            Nous croyons fermement que le luxe réside dans les détails. De l'emplacement exceptionnel à l'architecture audacieuse, 
            en passant par la qualité irréprochable des finitions, nos critères de sélection sont d'une exigence absolue. 
            Que ce soit à Abidjan, Cotonou, Aboisso ou Bonoua, nous dénichons pour vous les perles rares qui sauront sublimer votre quotidien.
          </p>
          <div className="pl-6 border-l-2 border-gold py-2 my-12">
            <p className="text-2xl text-white font-serif italic">
              "L'élégance n'est pas de se démarquer, mais d'être mémorable. C'est l'essence même des propriétés que nous vous proposons."
            </p>
          </div>
          <p>
            Notre engagement envers nos clients est total : confidentialité absolue, accompagnement sur-mesure et expertise pointue 
            du marché local et international. Avec Prestige Habitat, vous n'achetez pas seulement une propriété, vous investissez 
            dans un héritage, un sanctuaire privé conçu pour traverser le temps.
          </p>
        </div>
      </section>
    </div>
  );
}
