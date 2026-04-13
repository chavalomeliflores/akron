
import { GoogleGenAI, Type } from "@google/genai";
import type { Business } from '../types';

export const fetchBusinessesAroundStadium = async (): Promise<Business[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Genera una lista de 20 negocios ficticios pero realistas en un radio de 1 kilómetro alrededor del Estadio Akron en Zapopan, Jalisco, México (coordenadas aproximadas: 20.6728, -103.461). Incluye una variedad de tipos de negocios relevantes para un evento deportivo masivo, como restaurantes, hoteles, bares y tiendas de souvenirs. Para cada negocio, proporciona datos económicos mensuales de ingresos (revenue) para los 6 meses previos a un gran evento ('antes').",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "Un identificador único para el negocio." },
              name: { type: Type.STRING, description: "El nombre del negocio." },
              type: {
                type: Type.STRING,
                enum: ['Restaurante', 'Hotel', 'Tienda de conveniencia', 'Bar', 'Tienda de Souvenirs', 'Transporte', 'Servicios'],
                description: "La categoría del negocio."
              },
              location: {
                type: Type.OBJECT,
                properties: {
                  lat: { type: Type.NUMBER, description: "Latitud del negocio." },
                  lng: { type: Type.NUMBER, description: "Longitud del negocio." }
                },
                required: ["lat", "lng"]
              },
              economicData: {
                type: Type.OBJECT,
                properties: {
                  antes: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        month: { type: Type.STRING, description: "Mes del dato (ej. 'Ene', 'Feb')." },
                        revenue: { type: Type.NUMBER, description: "Ingresos mensuales en MXN." }
                      },
                      required: ["month", "revenue"]
                    }
                  }
                },
                required: ["antes"]
              }
            },
            required: ["id", "name", "type", "location", "economicData"]
          }
        },
      },
    });

    const jsonText = response.text.trim();
    const businesses = JSON.parse(jsonText);

    // Gemini might not return data for durante/despues, so we add empty arrays to match the type.
    return businesses.map((business: any) => ({
      ...business,
      economicData: {
        ...business.economicData,
        durante: [],
        despues: [],
      }
    }));

  } catch (error) {
    console.error("Error fetching data from Gemini API:", error);
    throw new Error("No se pudieron cargar los datos de los negocios. Inténtalo de nuevo más tarde.");
  }
};
