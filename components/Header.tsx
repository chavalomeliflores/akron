
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-500 mb-2">
        Impacto Económico del Mundial
      </h1>
      <p className="text-lg text-gray-400 max-w-3xl mx-auto">
        Análisis de la actividad económica en un radio de 1km alrededor del <span className="font-bold text-gray-200">Estadio Akron</span> antes, durante y después del evento.
      </p>
    </header>
  );
};

export default Header;
