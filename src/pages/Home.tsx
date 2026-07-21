import Hero from '../components/Hero';
import Features from '../components/Features';
import Philosophy from '../components/Philosophy';
import Protocol from '../components/Protocol';
import CTASection from '../components/CTASection';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <CTASection />
    </div>
  );
}
