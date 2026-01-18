
import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcos Vinícius',
    role: 'Local Guide • 12 avaliações',
    text: 'Trabalho de excelência. O engenheiro Ericson acompanhou cada detalhe da reforma do meu apartamento no Caminho das Árvores. Empresa muito séria e transparente com os custos.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    stars: 5,
    date: 'há 2 meses'
  },
  {
    name: 'Ana Paula Cavalcanti',
    role: '8 avaliações',
    text: 'Contratei para resolver um problema crônico de infiltração na laje. A equipe técnica foi muito profissional e a impermeabilização ficou perfeita. Recomendo muito a Construbahia.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    stars: 5,
    date: 'há 5 meses'
  },
  {
    name: 'Bruno Oliveira',
    role: 'Local Guide • 24 avaliações',
    text: 'Profissionais extremamente competentes. O Edmundo é um engenheiro muito experiente e nos passou muita segurança no gerenciamento da obra da nossa clínica. Entrega rigorosa no prazo.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    stars: 5,
    date: 'há 1 mês'
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-3xl md:text-4xl text-strongBlue mb-4 font-montserrat">Avaliações dos Clientes</h2>
            <div className="w-20 h-1.5 bg-primaryBlue mb-6 rounded-full"></div>
            <p className="text-bodyText max-w-xl font-openSans">
              Nossa reputação é construída com engenharia de precisão e a satisfação de quem confia em nosso trabalho.
            </p>
          </div>
          
          <div className="bg-iceGray p-4 rounded-brand border border-gray-100 flex items-center gap-4 shadow-sm">
            <div className="flex flex-col items-center border-r border-gray-200 pr-4">
              <span className="text-3xl font-bold text-strongBlue">5.0</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-[#FBBC05] text-[#FBBC05]" />
                ))}
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                <span className="text-sm font-bold text-gray-700">Google Reviews</span>
              </div>
              <a href="#" className="text-xs text-primaryBlue hover:underline font-semibold mt-1">Ver todas as avaliações</a>
            </div>
          </div>
        </div>

        <div className="relative px-4 sm:px-12">
          {/* Main Carousel Container */}
          <div className="max-w-4xl mx-auto">
            <div className={`transition-all duration-500 transform ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
              <div className="bg-white p-8 md:p-12 rounded-brand border border-gray-100 shadow-xl relative overflow-hidden">
                <Quote className="absolute top-6 right-8 text-primaryBlue/10 w-24 h-24 -z-0" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <img 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name} 
                      className="w-16 h-16 rounded-full object-cover ring-4 ring-iceGray" 
                      loading="lazy"
                    />
                    <div className="flex-1">
                      <h4 className="text-strongBlue font-bold text-lg leading-tight">{testimonials[currentIndex].name}</h4>
                      <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{testimonials[currentIndex].role}</p>
                    </div>
                    <div className="hidden sm:block bg-gray-50 p-2 rounded-full shadow-inner">
                      <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      </svg>
                    </div>
                  </div>
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].stars)].map((_, i) => (
                      <Star key={i} size={20} className="fill-[#FBBC05] text-[#FBBC05]" />
                    ))}
                    <span className="text-xs text-gray-400 ml-3 font-bold uppercase self-center">{testimonials[currentIndex].date}</span>
                  </div>
                  
                  <p className="text-bodyText text-lg md:text-xl leading-relaxed italic font-openSans">
                    "{testimonials[currentIndex].text}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white shadow-lg border border-gray-100 text-strongBlue hover:bg-primaryBlue hover:text-white transition-all transform hover:scale-110 z-20"
            aria-label="Avaliação anterior"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white shadow-lg border border-gray-100 text-strongBlue hover:bg-primaryBlue hover:text-white transition-all transform hover:scale-110 z-20"
            aria-label="Próxima avaliação"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true);
                    setCurrentIndex(index);
                  }
                }}
                className={`h-2 rounded-full transition-all duration-300 ${currentIndex === index ? 'w-8 bg-primaryBlue shadow-sm' : 'w-2 bg-gray-200 hover:bg-gray-300'}`}
                aria-label={`Ir para avaliação ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
