
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Business, TimePeriod, EconomicData } from '../types';
import { BUSINESS_TYPE_COLORS } from '../constants';

interface ChartComponentProps {
  business: Business | null;
  timePeriod: TimePeriod;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(value);
};

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 p-3 border border-gray-600 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-200">{`${label}`}</p>
        <p className="text-emerald-400">{`Ingresos: ${formatCurrency(payload[0].value)}`}</p>
      </div>
    );
  }
  return null;
};


const ChartComponent: React.FC<ChartComponentProps> = ({ business, timePeriod }) => {
  if (!business) {
    return (
        <div className="flex items-center justify-center h-full bg-gray-800/50 rounded-lg border-2 border-dashed border-gray-600">
            <p className="text-gray-400 text-lg">Selecciona un negocio en el mapa para ver sus datos</p>
        </div>
    );
  }

  const data = business.economicData[timePeriod];
  const barColor = BUSINESS_TYPE_COLORS[business.type] || '#6b7280';
  
  const titleMap = {
      antes: 'Antes del Mundial',
      durante: 'Durante el Mundial',
      despues: 'Después del Mundial'
  }

  return (
    <div className="w-full h-full bg-gray-800 p-4 rounded-lg flex flex-col">
        <h3 className="text-xl font-bold text-white mb-1">{business.name}</h3>
        <p className="text-sm text-gray-400 mb-4">Ingresos Mensuales ({titleMap[timePeriod]})</p>
        {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                <XAxis dataKey="month" stroke="#9ca3af" tick={{ fill: '#d1d5db' }} />
                <YAxis stroke="#9ca3af" tick={{ fill: '#d1d5db' }} tickFormatter={formatCurrency} width={100} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(110, 231, 183, 0.1)' }}/>
                <Bar dataKey="revenue" name="Ingresos" fill={barColor} radius={[4, 4, 0, 0]} />
            </BarChart>
            </ResponsiveContainer>
        ) : (
            <div className="flex-grow flex items-center justify-center">
                <p className="text-gray-500">No hay datos disponibles para el periodo "{titleMap[timePeriod]}".</p>
            </div>
        )}
    </div>
  );
};

export default ChartComponent;
