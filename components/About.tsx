
import React from 'react';
import { Target, Lightbulb, ShieldCheck, History, Quote } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      title: 'Missão',
      description: 'Transformar projetos em realidade através de uma engenharia ética e tecnicamente impecável.',
      icon: <Target className="w-6 h-6 text-primaryBlue" />,
    },
    {
      title: 'Visão',
      description: 'Ser a referência máxima em Salvador para reformas de alto padrão e manutenção predial.',
      icon: <Lightbulb className="w-6 h-6 text-primaryBlue" />,
    },
    {
      title: 'Valores',
      description: 'Rigor técnico, transparência orçamentária e compromisso com a segurança estrutural.',
      icon: <ShieldCheck className="w-6 h-6 text-primaryBlue" />,
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center mb-24">
          {/* Coluna da Esquerda: História e Texto */}
          <div className="w-full lg:w-3/5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iceGray border border-gray-100 mb-6">
              <History size={16} className="text-primaryBlue" />
              <span className="text-xs font-bold text-strongBlue uppercase tracking-widest">Nossa Trajetória</span>
            </div>
            <h2 className="text-3xl md:text-5xl text-strongBlue leading-tight mb-8 font-montserrat">
              Liderança técnica com <span className="text-primaryBlue">foco em resultados</span> extraordinários.
            </h2>
            <div className="space-y-6 text-bodyText text-lg leading-relaxed font-openSans">
              <p>
                A Construbahia nasceu da união de engenheiros experientes, liderados por Ericson Oliveira, com um propósito claro: elevar o padrão técnico da construção civil e reformas no mercado baiano através de processos rigorosos e transparência absoluta.
              </p>
              <p>
                Especialistas em reformas de alto padrão e recuperação estrutural, nossa empresa se consolidou em Salvador pela capacidade de gerenciar obras complexas com precisão cirúrgica e cumprimento rigoroso de cronogramas.
              </p>
              <div className="bg-iceGray p-8 rounded-brand border-l-4 border-strongBlue relative mt-10 shadow-sm">
                <Quote className="absolute top-4 right-6 text-strongBlue/10 w-16 h-16" />
                <p className="text-strongBlue text-xl font-medium italic relative z-10 leading-relaxed">
                  "Engenharia de excelência não é sobre o que é visível, mas sobre a segurança e a técnica que sustentam cada centímetro da obra."
                </p>
                <div className="mt-4">
                  <p className="text-strongBlue font-bold">Ericson Oliveira</p>
                  <p className="text-primaryBlue text-sm font-semibold uppercase tracking-wider">Engenheiro Civil & CEO</p>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna da Direita: Foto Otimizada do CEO */}
          <div className="w-full lg:w-2/5 order-1 lg:order-2">
            <div className="relative group">
              {/* Elementos decorativos de fundo */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primaryBlue/30 rounded-brand translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-iceGray rounded-full -z-10 blur-2xl"></div>
              
              {/* Container da Imagem com Placeholder de Carregamento (Prevenção de CLS) */}
              <div className="relative z-10 aspect-[4/5] rounded-brand overflow-hidden shadow-2xl bg-gray-100 border border-gray-100">
                {/* Efeito Shimmer Shimmer */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-pulse"></div>
                
                <img
                  src="CEO.png"
                  alt="Ericson Oliveira, Engenheiro Civil e CEO da Construbahia - Especialista em Reformas em Salvador"
                  className="relative z-10 w-full h-full object-cover object-top grayscale-[0.2] hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
                
                {/* Overlay de Legenda Refinado */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-strongBlue/95 via-strongBlue/40 to-transparent flex items-end p-6 z-20">
                  <div className="w-full">
                    <div className="h-0.5 w-12 bg-primaryBlue mb-2"></div>
                    <p className="text-white font-bold text-xl font-montserrat leading-tight mb-0.5">Ericson Oliveira</p>
                    <p className="text-white/80 text-[10px] font-bold uppercase tracking-[0.2em]">Diretor Técnico CREA-BA</p>
                  </div>
                </div>
              </div>

              {/* Badge de Autoridade Refinado */}
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-brand shadow-2xl border border-gray-100 z-30 flex items-center gap-3 transform group-hover:-translate-y-1 transition-transform duration-300">
                <div className="bg-primaryBlue p-2.5 rounded-full text-white shadow-inner">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Qualidade</p>
                  <p className="text-strongBlue font-bold text-sm whitespace-nowrap">Garantia Técnica 100%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid de Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((item, index) => (
            <div 
              key={index} 
              className="bg-iceGray p-10 rounded-brand border border-transparent hover:border-primaryBlue/20 transition-all hover:bg-white hover:shadow-2xl group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primaryBlue/5 rounded-bl-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
              <div className="flex flex-col items-start">
                <div className="mb-6 p-4 bg-white rounded-brand shadow-sm group-hover:bg-strongBlue group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="text-2xl text-strongBlue mb-4 font-montserrat">{item.title}</h4>
                <p className="text-bodyText leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
