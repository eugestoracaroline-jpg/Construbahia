import React from 'react';
import Navbar from './components/Navbar';
import About from './components/About';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

/**
 * Fix: This file contained a raw HTML dump which caused numerous compilation errors
 * such as 'Cannot find name DOCTYPE'. It has been converted into a proper React 
 * functional component that integrates with the rest of the application.
 */
const Sobre: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* We reuse the About component to display company information consistently */}
        <About />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Sobre;
