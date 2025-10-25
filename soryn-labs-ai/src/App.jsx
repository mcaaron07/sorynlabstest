import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import StatsSection from './components/StatsSection.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import BenefitsSection from './components/BenefitsSection.jsx';
import UseCasesSection from './components/UseCasesSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

const App = () => (
  <div className="relative min-h-screen overflow-x-hidden bg-midnight">
    <div className="pointer-events-none fixed inset-0 -z-10 opacity-80">
      <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-brand-500/30 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-[26rem] w-[26rem] translate-x-1/3 translate-y-1/3 rounded-full bg-blue-500/20 blur-[120px]" />
    </div>
    <Navbar />
    <main>
      <Hero />
      <StatsSection />
      <ServicesSection />
      <BenefitsSection />
      <UseCasesSection />
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default App;
