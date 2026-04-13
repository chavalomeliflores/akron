
import React from 'react';

const InfoCard: React.FC<{ title: string; children: React.ReactNode; icon: string }> = ({ title, children, icon }) => (
  <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:bg-gray-700/50 transition-colors duration-300">
    <div className="flex items-start">
      <div className="text-3xl mr-4 text-emerald-400">{icon}</div>
      <div>
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-gray-400 mt-1">{children}</p>
      </div>
    </div>
  </div>
);

const EconomicImpactSection: React.FC = () => {
  return (
    <div className="bg-gray-900/50 p-6 md:p-8 rounded-lg mt-8">
      <h2 className="text-3xl font-bold text-center mb-6 text-white">¿Cómo Afectará el Mundial a la Economía Local?</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <InfoCard title="Aumento del Turismo" icon="✈️">
          La llegada de miles de aficionados nacionales e internacionales impulsará la demanda en hoteles, restaurantes y transporte.
        </InfoCard>
        <InfoCard title="Creación de Empleo" icon="💼">
          Se generarán empleos temporales en sectores como hospitalidad, seguridad, logística y ventas para satisfacer la alta demanda del evento.
        </InfoCard>
        <InfoCard title="Impulso al Comercio" icon="📈">
          Los negocios locales, especialmente tiendas de souvenirs y bares, verán un incremento significativo en sus ventas durante los días de partido.
        </InfoCard>
        <InfoCard title="Visibilidad Internacional" icon="🌍">
          La exposición mediática global puede atraer futuras inversiones y turismo, posicionando a la ciudad como un destino atractivo a largo plazo.
        </InfoCard>
        <InfoCard title="Inversión en Infraestructura" icon="🏗️">
          Mejoras en transporte público y vialidades para el evento benefician a la comunidad de forma permanente, mejorando la conectividad.
        </InfoCard>
        <InfoCard title="Desafíos Potenciales" icon="⚠️">
          El aumento de precios (inflación temporal) y la congestión son desafíos que la ciudad deberá gestionar para maximizar los beneficios.
        </InfoCard>
      </div>
    </div>
  );
};

export default EconomicImpactSection;
