
import React from 'react';
import { ShieldCheck, MapPin, HardHat, CheckCircle } from 'lucide-react';

const StatsBar: React.FC = () => {
  const stats = [
    { label: 'Obras Entregues', value: '150+', icon: <CheckCircle className="w-5 h-5" /> },
    { label: 'Salvador e RMS', value: 'Atendimento', icon: <MapPin className="w-5 h-5" /> },
    { label: 'Garantia Técnica', value: '5 Anos', icon: <ShieldCheck className="w-5 h-5" /> },
    { label: 'Registro CREA-BA', value: 'Ativo', icon: <HardHat className="w-5 h-5" /> },
  ];

  return (
    <div className="bg-white py-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center md:items-start text-center md:text-left group">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-primaryBlue transition-transform group-hover:scale-110 duration-300">
                  {stat.icon}
                </span>
                <span className="text-xl md:text-2xl font-bold font-montserrat text-strongBlue">
                  {stat.value}
                </span>
              </div>
              <span className="text-[10px] md:text-xs text-bodyText font-bold uppercase tracking-widest">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsBar;