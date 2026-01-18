
import React, { useState, useEffect } from 'react';
import { X, CheckCircle, ArrowRight, Filter, Maximize2, ChevronLeft, ChevronRight, LayoutGrid, Image as ImageIcon } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: 'Escritório Advocacia Caminho das Árvores',
    category: 'Comercial',
    description: 'Reforma completa de layout, instalações e acabamentos em 250m².',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    problem: 'O cliente precisava de uma modernização urgente em um prédio antigo para transmitir autoridade. O layout original era compartimentado e escuro.',
    solution: 'Derrubada de divisórias para conceito aberto, instalação de forro acústico e projeto luminotécnico em LED. Trocamos toda a rede elétrica para suportar novos servidores.',
    result: 'Um ambiente de trabalho produtivo, moderno e que reduziu o consumo de energia em 35% através da automação de iluminação.',
    gallery: [
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 2,
    title: 'Residência Alto Padrão Alphaville',
    category: 'Residencial',
    description: 'Construção do zero com foco em eficiência energética e automação.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    problem: 'Terreno com aclive acentuado exigindo movimentação de terra complexa e contenção estrutural de alto nível.',
    solution: 'Projeto estrutural otimizado com fundações profundas e sistema de reuso de água de chuva integrado ao jardim vertical.',
    result: 'Casa entregue em 14 meses, rigorosamente no prazo, com custo final 5% abaixo do orçado inicialmente devido ao gerenciamento de suprimentos.',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 3,
    title: 'Recuperação Estrutural Horto',
    category: 'Residencial',
    description: 'Manutenção técnica preventiva em pilares e vigas expostas.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
    problem: 'Corrosão de armaduras em pilares da garagem devido à infiltração, comprometendo a segurança dos moradores.',
    solution: 'Escareamento do concreto degradado, tratamento das armaduras com inibidores de corrosão e recomposição com graute de alta resistência.',
    result: 'Estrutura 100% recuperada e certificada por laudo técnico, estendendo a vida útil da edificação em mais 25 anos.',
    gallery: [
      'https://images.unsplash.com/photo-1590053132232-6bc9d8934827?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200'
    ]
  },
  {
    id: 4,
    title: 'Fachada Comercial Stiep',
    category: 'Comercial',
    description: 'Modernização visual com uso de ACM e pele de vidro.',
    image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80&w=1200',
    problem: 'Fachada antiga com pastilhas soltando, gerando risco para pedestres e desvalorizando o imóvel comercial.',
    solution: 'Remoção controlada de pastilhas soltas, impermeabilização total e instalação de estrutura metálica para revestimento em ACM e vidros refletivos.',
    result: 'Valorização imediata do imóvel em 20% e eliminação de riscos de queda de materiais.',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&q=80&w=1200'
    ]
  }
];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const filteredProjects = filter === 'Todos' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const handleFilterChange = (newFilter: string) => {
    if (newFilter === filter || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setFilter(newFilter);
      setTimeout(() => {
        setIsAnimating(false);
      }, 50);
    }, 250);
  };

  const nextSlide = () => {
    if (selectedProject) {
      setCarouselIndex((prev) => (prev + 1) % selectedProject.gallery.length);
    }
  };

  const prevSlide = () => {
    if (selectedProject) {
      setCarouselIndex((prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
    }
  };

  useEffect(() => {
    if (selectedProject) setCarouselIndex(0);
  }, [selectedProject]);

  useEffect(() => {
    document.body.style.overflow = (selectedProject || activeLightboxImage) ? 'hidden' : 'unset';
  }, [selectedProject, activeLightboxImage]);

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeLightboxImage) setActiveLightboxImage(null);
        else setSelectedProject(null);
      }
      if (selectedProject && !activeLightboxImage) {
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [selectedProject, activeLightboxImage]);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl text-strongBlue mb-4 font-montserrat tracking-tight">Portfólio de Obras</h2>
          <div className="w-20 h-1.5 bg-primaryBlue mx-auto mb-6 rounded-full"></div>
          <p className="max-w-2xl mx-auto text-bodyText mb-12 font-openSans text-lg">
            Showroom de obras que entregam valor e segurança técnica aos nossos clientes em Salvador.
          </p>

          <div className="flex flex-col items-center gap-6 mb-16">
            <div className="flex flex-wrap justify-center items-center gap-3">
              <span className="text-gray-400 mr-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                <Filter size={14} /> Filtrar:
              </span>
              {['Todos', 'Residencial', 'Comercial'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleFilterChange(cat)}
                  disabled={isAnimating}
                  className={`px-8 py-3 rounded-full font-bold text-sm transition-all duration-500 border-2 ${
                    filter === cat 
                    ? 'bg-strongBlue text-white border-strongBlue shadow-xl ring-4 ring-strongBlue/10 scale-105' 
                    : 'bg-white text-strongBlue border-gray-100 hover:border-primaryBlue/30 hover:bg-iceGray shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] flex items-center gap-2">
              <LayoutGrid size={12} /> Exibindo {filteredProjects.length} {filteredProjects.length === 1 ? 'projeto' : 'projetos'}
            </div>
          </div>
        </div>

        <div 
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 transition-all duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
        >
          {filteredProjects.map((project, index) => (
            <div 
              key={`${project.id}-${filter}`} 
              className="group bg-white rounded-brand overflow-hidden shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 animate-fadeIn"
              style={{ 
                animationDelay: `${index * 80}ms`,
                animationFillMode: 'both'
              }}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-strongBlue/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                   <div className="bg-white/90 p-4 rounded-full text-strongBlue transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
                      <Maximize2 size={24} />
                   </div>
                </div>
                <div className="absolute top-4 right-4 bg-primaryBlue text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg z-10">
                  {project.category}
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-strongBlue font-montserrat text-xl mb-3 leading-tight group-hover:text-primaryBlue transition-colors">{project.title}</h4>
                <p className="text-bodyText text-sm leading-relaxed mb-6 line-clamp-2 font-openSans">{project.description}</p>
                <div className="flex items-center justify-end pt-6 border-t border-gray-100">
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="text-strongBlue font-bold text-sm hover:text-primaryBlue flex items-center gap-2 group/btn transition-colors"
                  >
                    Detalhes Técnicos <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="absolute inset-0 bg-strongBlue/70 backdrop-blur-md transition-opacity" onClick={() => setSelectedProject(null)}></div>
            <div className="relative bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-brand shadow-2xl animate-fadeIn scrollbar-hide">
              <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 z-30 p-2.5 bg-white/90 hover:bg-white rounded-full text-strongBlue shadow-lg group">
                <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              </button>
              
              <div className="flex flex-col">
                <div className="h-64 sm:h-[480px] w-full relative group cursor-zoom-in" onClick={() => setActiveLightboxImage(selectedProject.gallery[carouselIndex])}>
                  <img src={selectedProject.gallery[carouselIndex]} alt={selectedProject.title} className="w-full h-full object-cover transition-opacity duration-500" />
                  
                  {/* Overlay Informativo de Galeria */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-[10px] font-bold uppercase tracking-widest">
                    <ImageIcon size={12} /> {carouselIndex + 1} / {selectedProject.gallery.length}
                  </div>

                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><Maximize2 className="text-white w-10 h-10" /></div>
                  <div className="absolute bottom-0 left-0 w-full p-6 sm:p-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none">
                    <span className="text-primaryBlue text-xs font-bold uppercase tracking-widest mb-2 block">{selectedProject.category}</span>
                    <h3 className="text-white text-2xl sm:text-4xl font-montserrat">{selectedProject.title}</h3>
                  </div>
                  
                  {/* Botões de Navegação Diretos na Imagem Principal */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevSlide(); }} 
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white text-strongBlue rounded-full shadow-2xl transition-all transform hover:scale-110 z-20"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextSlide(); }} 
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 hover:bg-white text-strongBlue rounded-full shadow-2xl transition-all transform hover:scale-110 z-20"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>

                <div className="p-6 sm:p-10 bg-white">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7 space-y-10">
                      <div><h4 className="text-strongBlue font-bold uppercase text-xs tracking-widest mb-4 border-l-4 border-primaryBlue pl-3">O Desafio</h4><p className="text-bodyText leading-relaxed text-lg font-openSans">{selectedProject.problem}</p></div>
                      <div><h4 className="text-strongBlue font-bold uppercase text-xs tracking-widest mb-4 border-l-4 border-primaryBlue pl-3">Nossa Solução</h4><p className="text-bodyText leading-relaxed text-lg font-openSans">{selectedProject.solution}</p></div>
                      <div className="bg-iceGray p-8 rounded-brand border border-gray-100 shadow-inner">
                        <h4 className="text-strongBlue font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2"><CheckCircle className="text-primaryBlue" size={20} /> O Resultado</h4>
                        <p className="text-strongBlue font-semibold italic text-xl leading-relaxed font-openSans">"{selectedProject.result}"</p>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <h4 className="text-strongBlue font-bold uppercase text-xs tracking-widest mb-6 text-center lg:text-left">Outras imagens do projeto</h4>
                      <div className="grid grid-cols-3 gap-3">
                        {selectedProject.gallery.map((img, i) => (
                          <button 
                            key={i} 
                            onClick={() => setCarouselIndex(i)} 
                            className={`relative aspect-square rounded-brand overflow-hidden border-2 transition-all duration-300 shadow-sm ${
                              carouselIndex === i 
                                ? 'border-primaryBlue ring-2 ring-primaryBlue/20 scale-100 shadow-md' 
                                : 'border-transparent opacity-60 hover:opacity-100 scale-95'
                            }`}
                          >
                            <img src={img} alt={`Miniatura ${i}`} className="w-full h-full object-cover" />
                            {carouselIndex === i && (
                              <div className="absolute inset-0 bg-primaryBlue/10 flex items-center justify-center">
                                <div className="w-1 h-1 bg-white rounded-full shadow-sm"></div>
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                      
                      <div className="mt-10 p-6 bg-iceGray rounded-brand border border-gray-100">
                        <p className="text-xs text-bodyText font-bold uppercase tracking-widest mb-2">Especificações</p>
                        <p className="text-sm text-bodyText leading-relaxed">Este projeto foi executado sob rigorosos padrões de segurança do CREA-BA, com acompanhamento técnico diário.</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-16 pt-10 border-t border-gray-100 flex flex-col items-center">
                    <p className="text-bodyText mb-6 font-semibold">Gostou deste resultado? Vamos planejar o seu projeto.</p>
                    <a href="#contato" onClick={() => setSelectedProject(null)} className="bg-primaryBlue text-white px-10 py-4 rounded-brand font-bold text-lg hover:bg-strongBlue transition-all shadow-lg transform hover:-translate-y-1 flex items-center gap-3 group">Solicitar orçamento gratuito <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeLightboxImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-strongBlue/95 backdrop-blur-md animate-fadeIn">
            <button onClick={() => setActiveLightboxImage(null)} className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-10 group"><X size={32} className="group-hover:scale-110 transition-transform" /></button>
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveLightboxImage(null)}></div>
            <img src={activeLightboxImage} alt="Zoom" className="max-w-full max-h-[90vh] object-contain rounded-brand shadow-2xl relative z-1 animate-fadeIn ring-8 ring-white/5" />
          </div>
        )}

        <div className="mt-24 text-center">
          <p className="text-bodyText mb-8 italic text-lg">Pronto para transformar sua ideia em uma obra de excelência?</p>
          <a href="#contato" className="inline-flex items-center gap-4 bg-strongBlue text-white px-12 py-5 rounded-brand font-bold text-xl hover:bg-primaryBlue transition-all shadow-2xl transform hover:-translate-y-1">Falar com um especialista agora <ArrowRight size={24} /></a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
