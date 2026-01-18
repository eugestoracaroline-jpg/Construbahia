
import React from 'react';
import { Calendar, CheckCircle, Users, HardHat } from 'lucide-react';

const StatsBar: React.FC = () => {
  const stats = [
    { label: 'Anos de Mercado', value: '15+', icon: <Calendar className="w-5 h-5" /> },
    { label: 'Obras Entregues', value: '350+', icon: <CheckCircle className="w-5 h-5" /> },
    { label: 'Equipe de Engenharia', value: 'Própria', icon: <Users className="w-5 h-5" /> },
    { label: 'Registro CREA-BA', value: 'Ativo', icon: <HardHat className="w-5 h-5" /> },
  ];

  return (
    <div className="bg-white py-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center md:items-start text-center md:text-left group">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-strongBlue transition-transform group-hover:scale-110 duration-300">
                  {stat.icon}
                </span>
                <span className="text-2xl md:text-3xl font-bold font-montserrat text-strongBlue">
                  {stat.value}
                </span>
              </div>
              <span className="text-xs md:text-sm text-bodyText font-semibold uppercase tracking-wider">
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
