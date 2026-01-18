
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import About from './components/About';
import Services from './components/Services';
import Differentials from './components/Differentials';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        {/* Authority Bar right below the Hero */}
        <StatsBar />

        {/* Brand Foundation */}
        <About />

        {/* The Funnel Sequence */}
        <Services />
        <Differentials />
        <Portfolio />
        
        {/* Trust Builders */}
        <Testimonials />
        <FAQ />
        
        {/* The Final Hook */}
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
