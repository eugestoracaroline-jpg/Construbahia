
import React from 'react';
import { CheckCircle2, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2070"
          alt="Canteiro de obras limpo e organizado pela Construbahia em Salvador"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-strongBlue/80 mix-blend-multiply"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="lg:w-2/3">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 mb-6">
            <MapPin className="text-primaryBlue w-4 h-4" />
            <span className="text-white text-xs font-bold uppercase tracking-wider">Atendemos Salvador e Região Metropolitana</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-montserrat text-white leading-tight mb-6">
            Líder em Reformas e Construção com <span className="text-primaryBlue">150+ Obras Entregues.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 font-openSans mb-10 max-w-2xl leading-relaxed">
            Engenharia de alta performance em Salvador e RMS. Projetos residenciais e comerciais entregues com rigor técnico, transparência total e garantia de 5 anos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contato"
              className="bg-primaryBlue text-white px-8 py-4 rounded-brand font-bold text-lg shadow-2xl hover:bg-strongBlue transition-all transform hover:scale-105 flex items-center justify-center"
            >
              Solicitar Orçamento Grátis
            </a>
            <a
              href="#portfolio"
              className="bg-transparent text-white border-2 border-white/50 px-8 py-4 rounded-brand font-bold text-lg hover:bg-white hover:text-strongBlue transition-all flex items-center justify-center"
            >
              Conhecer Nossas Obras
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;