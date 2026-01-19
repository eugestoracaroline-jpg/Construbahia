
import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck, Check } from 'lucide-react';

const testimonials = [
  {
    name: 'Dr. Ricardo Menezes',
    role: 'Proprietário em Alphaville Salvador',
    text: 'A Construbahia elevou o patamar da nossa obra. O rigor técnico do Ericson Oliveira garantiu que cada detalhe do projeto arquitetônico fosse executado com perfeição. Transparência impecável com o cronograma financeiro.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    stars: 5,
    tag: 'Construção Residencial'
  },
  {
    name: 'Beatriz Vasconcelos',
    role: 'CEO - Escritório no Caminho das Árvores',
    text: 'Reformar um ambiente corporativo sem interromper as atividades parecia impossível, mas a gestão da Construbahia foi cirúrgica. Limpeza, organização e silêncio absoluto nos horários combinados. Excelência define.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    stars: 5,
    tag: 'Reforma Corporativa'
  },
  {
    name: 'Eng. Carlos Alberto',
    role: 'Síndico Profissional - Horto Florestal',
    text: 'Contratamos a Construbahia para a recuperação estrutural da fachada do condomínio. O laudo técnico e a execução superaram todas as expectativas da assembleia. Uma empresa que realmente entende de engenharia de alta performance.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    stars: 5,
    tag: 'Manutenção Predial'
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const next = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Elementos Decorativos de Fundo */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-iceGray/50 -skew-x-12 translate-x-1/2 -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-primaryBlue/10 px-3 py-1 rounded-full mb-4">
              <ShieldCheck size={16} className="text-primaryBlue" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-strongBlue">Excelência Comprovada</span>
            </div>
            <h2 className="text-3xl md:text-5xl text-strongBlue font-montserrat tracking-tight mb-6">
              A Palavra de Quem <br />Confia na Nossa <span className="text-primaryBlue">Engenharia</span>
            </h2>
          </div>

          <div className="bg-white p-6 rounded-brand shadow-2xl border border-gray-100 flex items-center gap-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-strongBlue leading-none mb-1">5.0</p>
              <div className="flex justify-center gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-[#FBBC05] text-[#FBBC05]" />)}
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Google Score</p>
            </div>
            <div className="h-12 w-px bg-gray-100"></div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                {/* Fix: Replaced escaped quotes with %22 to avoid TSX parsing errors interpreted as property 'G' */}
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_Logo.svg" alt="Google" className="w-4 h-4" />
                <span className="text-xs font-bold text-gray-700">Avaliações Verificadas</span>
              </div>
              <p className="text-xs text-bodyText">Reputação máxima no setor de <br />construção civil em Salvador.</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="max-w-5xl mx-auto">
            <div className={`transition-all duration-500 transform ${isAnimating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'}`}>
              <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[400px]">
                <div className="md:w-2/5 relative h-64 md:h-auto">
                  <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-strongBlue/80 to-transparent flex items-end p-8">
                    <div>
                      <p className="text-white font-montserrat font-bold text-xl">{testimonials[currentIndex].name}</p>
                      <p className="text-white/80 text-xs font-semibold">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-3/5 p-8 md:p-14 flex flex-col justify-center relative bg-iceGray/30">
                  <Quote className="absolute top-10 right-10 text-primaryBlue/10 w-24 h-24" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="bg-primaryBlue p-1 rounded-full text-white">
                        <Check size={12} strokeWidth={4} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primaryBlue">{testimonials[currentIndex].tag}</span>
                    </div>
                    <p className="text-xl md:text-2xl text-strongBlue font-openSans italic leading-relaxed mb-8">
                      "{testimonials[currentIndex].text}"
                    </p>
                    <div className="flex gap-1">
                      {[...Array(testimonials[currentIndex].stars)].map((_, i) => (
                        <Star key={i} size={18} className="fill-[#FBBC05] text-[#FBBC05]" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center md:justify-between items-center mt-12 gap-6 max-w-5xl mx-auto">
             <div className="flex gap-4">
                <button onClick={prev} className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-strongBlue hover:bg-strongBlue hover:text-white transition-all shadow-sm">
                  <ChevronLeft size={24} />
                </button>
                <button onClick={next} className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-strongBlue hover:bg-strongBlue hover:text-white transition-all shadow-sm">
                  <ChevronRight size={24} />
                </button>
             </div>
             <div className="hidden md:flex gap-2">
                {testimonials.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCurrentIndex(i)}
                    className={`h-1.5 transition-all duration-300 rounded-full ${currentIndex === i ? 'w-12 bg-primaryBlue' : 'w-3 bg-gray-200'}`} 
                  />
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
