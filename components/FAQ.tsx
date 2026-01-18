
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "Quanto tempo demora para receber um orçamento?",
    answer: "Para reformas de pequeno e médio porte, entregamos o orçamento detalhado em até 48h úteis após a visita técnica inicial. Para obras complexas ou gerenciamento, o prazo pode variar entre 3 a 5 dias."
  },
  {
    question: "Vocês atendem reformas pequenas em apartamentos?",
    answer: "Sim, atendemos reformas residenciais de todos os portes em Salvador, desde que o escopo exija acompanhamento técnico de engenharia para garantir a segurança da estrutura e das instalações."
  },
  {
    question: "A Construbahia fornece os materiais da obra?",
    answer: "Trabalhamos com o modelo 'Chave na Mão', onde cuidamos de toda a logística de compra e entrega de materiais através de fornecedores parceiros com descontos exclusivos, ou apenas com a mão de obra técnica. Você escolhe o que for mais cômodo."
  },
  {
    question: "Como funciona a garantia dos serviços?",
    answer: "Todos os nossos serviços possuem garantia legal de 5 anos para problemas estruturais e de impermeabilização, além da assistência técnica imediata para instalações elétricas e hidráulicas conforme contrato."
  },
  {
    question: "Vocês fazem o acompanhamento diário da obra?",
    answer: "Sim. Nosso engenheiro e CEO Ericson Oliveira realiza visitas constantes e supervisão técnica rigorosa para assegurar que o cronograma e a qualidade técnica sejam respeitados em cada etapa."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-iceGray">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-strongBlue mb-4 font-montserrat tracking-tight">Dúvidas Frequentes</h2>
          <div className="w-20 h-1.5 bg-primaryBlue mx-auto mb-6 rounded-full"></div>
          <p className="text-bodyText">Esclarecemos os principais pontos para que você inicie sua obra com total segurança.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-brand overflow-hidden shadow-sm bg-white transition-all hover:shadow-md">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="font-bold text-strongBlue pr-4 font-montserrat text-sm md:text-base">{faq.question}</span>
                {openIndex === index ? <ChevronUp className="text-primaryBlue shrink-0" /> : <ChevronDown className="text-gray-400 shrink-0" />}
              </button>
              {openIndex === index && (
                <div className="p-6 bg-white border-t border-gray-100 animate-fadeIn">
                  <p className="text-bodyText text-sm leading-relaxed font-openSans">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
