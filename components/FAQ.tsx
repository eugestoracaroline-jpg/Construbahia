
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react';

const faqs = [
  {
    question: "Como a Construbahia garante a valorização do meu imóvel?",
    answer: "Nossa engenharia foca no 'Custo-Benefício Inteligente'. Utilizamos materiais de alta durabilidade e técnicas construtivas modernas que reduzem custos de manutenção futura, garantindo que sua reforma ou construção seja um ativo que valoriza acima da média do mercado de Salvador."
  },
  {
    question: "Quais são as garantias técnicas e jurídicas oferecidas?",
    answer: "Além da garantia legal de 5 anos para estrutura e impermeabilização, todos os nossos projetos são registrados no CREA-BA (Anotação de Responsabilidade Técnica - ART). Você recebe um Manual do Proprietário detalhado com todas as especificações técnicas e cronogramas executados."
  },
  {
    question: "Como funciona o controle de prazos em obras de alto padrão?",
    answer: "Utilizamos metodologias ágeis de gerenciamento. Cada etapa é monitorada diariamente pelo nosso CEO e engenheiro, Ericson Oliveira. O cliente tem acesso a relatórios quinzenais de evolução, garantindo que a data de entrega seja respeitada sem concessões na qualidade técnica."
  },
  {
    question: "Vocês realizam a gestão completa de suprimentos?",
    answer: "Sim. No modelo 'Chave na Mão', realizamos desde a cotação técnica até a fiscalização da entrega dos materiais. Nossa rede de fornecedores parceiros em Salvador oferece condições exclusivas, eliminando o estresse logístico do cliente."
  },
  {
    question: "É possível realizar uma reforma com o imóvel habitado?",
    answer: "Sim, somos especialistas em 'Obras Limpas'. Implementamos barreiras de poeira, cronogramas de ruído controlado e organização rigorosa para minimizar o impacto na sua rotina, mantendo a segurança e o conforto da sua família."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-iceGray/50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-white rounded-2xl shadow-sm">
              <HelpCircle className="text-primaryBlue w-6 h-6" />
            </div>
          </div>
          <h2 className="text-3xl md:text-5xl text-strongBlue mb-6 font-montserrat tracking-tight">Transparência <span className="text-primaryBlue">Total</span></h2>
          <p className="text-bodyText text-lg max-w-2xl mx-auto font-openSans">
            Entendemos que uma obra de alto padrão exige respostas claras. <br className="hidden md:block" /> Tire suas dúvidas sobre o nosso processo executivo.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`group transition-all duration-300 border rounded-brand overflow-hidden ${
                openIndex === index ? 'bg-white border-primaryBlue/20 shadow-xl' : 'bg-white border-gray-100 hover:border-gray-200 shadow-sm'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-bold font-montserrat transition-colors ${openIndex === index ? 'text-primaryBlue' : 'text-strongBlue'}`}>
                  {faq.question}
                </span>
                <div className={`p-1.5 rounded-full transition-all ${openIndex === index ? 'bg-primaryBlue text-white rotate-180' : 'bg-iceGray text-gray-400 group-hover:text-strongBlue'}`}>
                  <ChevronDown size={18} />
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 border-t border-gray-50">
                  <p className="text-bodyText leading-relaxed font-openSans text-sm md:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-strongBlue p-8 md:p-10 rounded-[20px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full translate-x-8 -translate-y-8"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h4 className="text-white text-xl md:text-2xl font-bold mb-2 font-montserrat">Ainda tem alguma dúvida específica?</h4>
              <p className="text-white/80 text-sm md:text-base">Fale diretamente com nossa diretoria técnica e receba uma orientação personalizada.</p>
            </div>
            <a 
              href="#contato" 
              className="bg-white text-strongBlue px-8 py-4 rounded-brand font-bold text-sm uppercase tracking-widest hover:bg-primaryBlue hover:text-white transition-all shadow-lg flex items-center gap-3 whitespace-nowrap"
            >
              Consultar Especialista <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
