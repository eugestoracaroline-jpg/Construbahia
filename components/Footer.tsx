
import React from 'react';
import { Facebook, Instagram, Linkedin, Shield } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-brand bg-iceGray p-1">
                <img 
                  src="logo.jpeg" 
                  alt="Logo Rodapé" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-bold font-montserrat tracking-tight text-strongBlue">
                CONSTRU<span className="text-primaryBlue">BAHIA</span>
              </span>
            </div>
            <p className="text-bodyText text-sm leading-relaxed">
              Referência em engenharia e reformas em Salvador. Qualidade técnica, compromisso com prazos e transparência total com o cliente sob direção de Ericson Oliveira.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-strongBlue hover:text-primaryBlue transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-strongBlue hover:text-primaryBlue transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-strongBlue hover:text-primaryBlue transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-strongBlue text-lg font-bold mb-6">Navegação</h4>
            <ul className="space-y-4 text-bodyText text-sm font-semibold">
              <li><a href="#inicio" className="hover:text-primaryBlue transition-colors">Início</a></li>
              <li><a href="#servicos" className="hover:text-primaryBlue transition-colors">Nossos Serviços</a></li>
              <li><a href="#diferenciais" className="hover:text-primaryBlue transition-colors">Diferenciais</a></li>
              <li><a href="#portfolio" className="hover:text-primaryBlue transition-colors">Portfólio</a></li>
              <li><a href="#contato" className="hover:text-primaryBlue transition-colors">Solicitar Orçamento</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-strongBlue text-lg font-bold mb-6">Serviços</h4>
            <ul className="space-y-4 text-bodyText text-sm">
              <li>Construção de Alto Padrão</li>
              <li>Gerenciamento de Obras</li>
              <li>Reforma Residencial</li>
              <li>Manutenção de Condomínios</li>
              <li>Impermeabilização Técnica</li>
            </ul>
          </div>

          <div>
            <h4 className="text-strongBlue text-lg font-bold mb-6">Selo de Autoridade</h4>
            <div className="flex items-center gap-3 text-bodyText text-sm leading-relaxed mb-6">
              <Shield className="text-primaryBlue shrink-0 w-6 h-6" />
              <p className="font-bold">Engenharia Registrada e Certificada</p>
            </div>
            <div className="bg-iceGray p-4 rounded-brand border border-gray-200">
               <p className="text-xs font-bold text-strongBlue uppercase mb-1">CREA-BA Registrado</p>
               <p className="text-xs text-bodyText">Garantia de segurança técnica legal em todos os projetos executados pela nossa equipe.</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Construbahia Engenharia e Reformas. Salvador, BA.
          </p>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">
            Engenharia Civil de Excelência
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
