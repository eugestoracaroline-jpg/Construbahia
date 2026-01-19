
import React from 'react';
import { Building2, ClipboardList, PenTool, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'Construção e Reforma',
    description: 'Soluções "chave na mão". Executamos sua obra do alicerce ao acabamento fino com gestão total de materiais e pessoal.',
    icon: <Building2 className="w-8 h-8" />,
    // Otimizado: w=600 e q=70 para balanço entre nitidez e velocidade de carregamento
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=70&w=600'
  },
  {
    title: 'Gerenciamento de Obras',
    description: 'Foco em economia e prazo. Fiscalizamos cada etapa para garantir que o projeto seja seguido à risca e sem desperdícios.',
    icon: <ClipboardList className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=70&w=600'
  },
  {
    title: 'Projetos de Engenharia',
    description: 'Elaboração de projetos estruturais, elétricos e hidrossanitários otimizados para máxima eficiência e segurança.',
    icon: <PenTool className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1503387762-592dea58ef23?auto=format&fit=crop&q=70&w=600'
  },
  {
    title: 'Impermeabilização',
    description: 'Técnicas avançadas para solucionar infiltrações em lajes, reservatórios e áreas úmidas com garantia técnica estendida.',
    icon: <ShieldCheck className="w-8 h-8" />,
    image: 'https://images.unsplash.com/photo-1517646273441-2a13914878a8?auto=format&fit=crop&q=70&w=600'
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-strongBlue mb-4">Nossos Pilares</h2>
          <div className="w-20 h-1.5 bg-primaryBlue mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-bodyText">
            Oferecemos uma visão 360º da engenharia civil para que você não tenha dor de cabeça com sua obra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-brand shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col h-full">
              <div className="h-48 overflow-hidden relative">
                <img
                  src={service.image}
                  alt={`Serviço de ${service.title} em Salvador - Construbahia`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-4 left-4 bg-strongBlue/90 p-2 rounded-brand text-white shadow-lg">
                  {React.cloneElement(service.icon as React.ReactElement<{ className?: string }>, { className: 'w-6 h-6' })}
                </div>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl text-strongBlue mb-3">{service.title}</h3>
                <p className="text-bodyText text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="px-6 pb-6 mt-auto">
                <a href="#contato" className="text-strongBlue text-xs font-bold uppercase tracking-widest hover:text-primaryBlue">Saber mais →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
