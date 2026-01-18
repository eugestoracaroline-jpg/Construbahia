
import React, { useState, useEffect } from 'react';
import { Menu, X, HardHat } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Portfólio', href: '#portfolio' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-strongBlue p-1.5 rounded-brand">
              <HardHat className="text-white w-6 h-6" />
            </div>
            <span className={`text-xl font-bold font-montserrat tracking-tight ${scrolled ? 'text-strongBlue' : 'text-white'}`}>
              CONSTRU<span className={scrolled ? 'text-primaryBlue' : 'text-white/80'}>BAHIA</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-semibold transition-colors hover:text-primaryBlue ${scrolled ? 'text-strongBlue' : 'text-white'}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              className="bg-primaryBlue text-white px-5 py-2.5 rounded-brand font-bold text-sm shadow-lg hover:bg-strongBlue transition-all transform hover:-translate-y-0.5"
            >
              Orçamento Grátis
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-strongBlue' : 'text-white'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-semibold text-strongBlue hover:text-primaryBlue border-b border-gray-100"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="#contato"
              onClick={() => setIsOpen(false)}
              className="block w-full bg-primaryBlue text-white text-center py-4 rounded-brand font-bold"
            >
              Solicitar Orçamento Grátis
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
