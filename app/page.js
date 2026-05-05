import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import About from '../components/About';
import Services from '../components/Services';
import Team from '../components/Team';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <div className="mx-auto max-w-7xl px-6 py-12 space-y-20 lg:px-8">
        <ScrollReveal>
          <HeroSection />
        </ScrollReveal>
        <ScrollReveal delay={60}>
          <About />
        </ScrollReveal>
        <ScrollReveal delay={60}>
          <Services />
        </ScrollReveal>
        <ScrollReveal delay={60}>
          <Team />
        </ScrollReveal>
      </div>
      <Footer />
    </main>
  );
}
