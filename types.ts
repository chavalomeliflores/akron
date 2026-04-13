
export interface EconomicData {
  month: string;
  revenue: number;
}

export interface Business {
  id: string;
  name: string;
  type: 'Restaurante' | 'Hotel' | 'Tienda de conveniencia' | 'Bar' | 'Tienda de Souvenirs' | 'Transporte' | 'Servicios';
  location: {
    lat: number;
    lng: number;
  };
  economicData: {
    antes: EconomicData[];
    // Placeholders for future data
    durante: EconomicData[]; 
    despues: EconomicData[];
  };
}

export type TimePeriod = 'antes' | 'durante' | 'despues';
