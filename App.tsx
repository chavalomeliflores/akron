
import React, { useState, useEffect, useCallback } from 'react';
import { GoogleGenAI } from "@google/genai";
import Header from './components/Header';
import MapComponent from './components/MapComponent';
import ChartComponent from './components/ChartComponent';
import EconomicImpactSection from './components/EconomicImpactSection';
import { fetchBusinessesAroundStadium } from './services/geminiService';
import type { Business, TimePeriod } from './types';
import { BUSINESS_TYPE_EMOJIS } from './constants';

const App: React.FC = () => {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('antes');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadBusinessData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchBusinessesAroundStadium();
      setBusinesses(data);
      if (data.length > 0) {
        setSelectedBusiness(data[0]);
      }
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBusinessData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const TimePeriodSelector: React.FC = () => (
    <div className="flex justify-center my-4 bg-gray-800 p-2 rounded-lg shadow-md">
      <button 
        onClick={() => setTimePeriod('antes')}
        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${timePeriod === 'antes' ? 'bg-emerald-500 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
      >
        Antes
      </button>
      <button 
        onClick={() => setTimePeriod('durante')}
        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${timePeriod === 'durante' ? 'bg-emerald-500 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
        disabled
      >
        Durante <span className="text-xs">(Próximamente)</span>
      </button>
      <button 
        onClick={() => setTimePeriod('despues')}
        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${timePeriod === 'despues' ? 'bg-emerald-500 text-white' : 'text-gray-400 hover:bg-gray-700'}`}
        disabled
      >
        Después <span className="text-xs">(Próximamente)</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <main className="container mx-auto p-4">
        <Header />
        
        {isLoading && (
            <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-400"></div>
                <p className="mt-4 text-lg text-gray-300">Generando análisis económico con IA...</p>
            </div>
        )}

        {error && (
            <div className="text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative my-4" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
                <button onClick={loadBusinessData} className="ml-4 bg-red-700 hover:bg-red-600 text-white font-bold py-1 px-3 rounded">Reintentar</button>
            </div>
        )}

        {!isLoading && !error && businesses.length > 0 && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-[500px]">
              <div className="lg:col-span-3 h-[400px] lg:h-full">
                <MapComponent businesses={businesses} selectedBusiness={selectedBusiness} onSelectBusiness={setSelectedBusiness} />
              </div>
              <div className="lg:col-span-2 h-full">
                 <ChartComponent business={selectedBusiness} timePeriod={timePeriod} />
              </div>
            </div>
             <TimePeriodSelector />
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                {businesses.slice(0, 4).map(b => (
                  <div key={b.id} className={`p-4 rounded-lg border-2 transition-transform duration-200 cursor-pointer ${selectedBusiness?.id === b.id ? 'bg-gray-700 border-emerald-500 scale-105' : 'bg-gray-800 border-gray-700 hover:bg-gray-700/80'}`} onClick={() => setSelectedBusiness(b)}>
                    <p className="font-bold text-lg text-white">{BUSINESS_TYPE_EMOJIS[b.type]} {b.name}</p>
                    <p className="text-sm text-gray-400">{b.type}</p>
                  </div>
                ))}
             </div>
          </>
        )}
        
        <EconomicImpactSection />
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Desarrollado con React, Tailwind CSS y la magia de Gemini AI.</p>
      </footer>
    </div>
  );
};

export default App;
