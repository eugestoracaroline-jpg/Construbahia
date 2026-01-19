
import React from 'react';
import { UserCheck, Calculator, Eye, CalendarCheck } from 'lucide-react';

const differentials = [
  {
    title: 'Liderança Técnica',
    description: 'Direção técnica do Engenheiro Ericson Oliveira, especialista com vasta bagagem no mercado baiano e reformas de alto padrão.',
    icon: <UserCheck className="w-10 h-10" />
  },
  {
    title: 'Orçamento Sem Surpresas',
    description: 'Levantamento detalhado e gratuito. Preços firmes baseados em planilhas técnicas reais e transparência total.',
    icon: <Calculator className="w-10 h-10" />
  },
  {
    title: 'Supervisão Especializada',
    description: 'Acompanhamento rigoroso para garantir que cada detalhe siga fielmente o projeto e as normas da ABNT.',
    icon: <Eye className="w-10 h-10" />
  },
  {
    title: 'Limpeza e Organização',
    description: 'Acreditamos que uma obra limpa é sinônimo de segurança, respeito ao cliente e eficiência produtiva.',
    icon: <CalendarCheck className="w-10 h-10" />
  }
];

const Differentials: React.FC = () => {
  return (
    <section id="diferenciais" className="py-24 bg-iceGray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl text-strongBlue mb-6 font-montserrat tracking-tight">Por que a Construbahia?</h2>
            <p className="text-bodyText mb-10 leading-relaxed font-openSans text-lg">
              Mais do que construir, entregamos confiança. Nossa engenharia é focada na satisfação do cliente através de processos claros e resultados impecáveis.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {differentials.map((item, index) => (
                <div key={index} className="flex flex-col gap-4 group">
                  <div className="text-strongBlue transform group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <div>
                    <h4 className="text-strongBlue text-lg mb-2 font-bold font-montserrat">{item.title}</h4>
                    <p className="text-bodyText text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="rounded-brand overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-primaryBlue/20">
              <img
                // Otimizado: w=800 e q=75 para imagem de destaque da seção
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=75&w=800"
                alt="Fachada moderna executada pela Construbahia em Salvador"
                className="w-full h-auto object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-700"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-strongBlue text-white p-6 rounded-brand shadow-xl hidden md:block">
              <p className="text-[10px] font-black uppercase tracking-widest text-primaryBlue mb-1">Autoridade Técnica</p>
              <p className="font-montserrat text-lg font-bold">CREA-BA Registrado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
