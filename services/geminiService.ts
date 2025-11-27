import { GoogleGenAI, Type } from "@google/genai";
import { InventoryItem } from "../types";

export const analyzeStockAndSuggestProcurement = async (inventory: InventoryItem[]): Promise<any> => {
  // Debug API Key presence
  if (!process.env.API_KEY) {
    console.error("API KEY IS MISSING. Please check your .env file or vite.config.ts");
    throw new Error("API Key no configurada. Revise la consola.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const lowStockItems = inventory.filter(item => item.currentStock <= item.minStock);

  if (lowStockItems.length === 0) {
    return {
      analysis: "El inventario está saludable. No se requiere reabastecimiento inmediato.",
      emailDraft: null
    };
  }

  const prompt = `
    Analiza la siguiente lista de productos con bajo stock.
    Genera un informe breve de la situación y redacta un correo formal para el departamento de compras (Procura).
    
    Productos Bajos en Stock:
    ${JSON.stringify(lowStockItems.map(i => ({ 
      nombre: i.name, 
      stock_actual: i.currentStock, 
      minimo: i.minStock, 
      codigo: i.code 
    })))}

    Genera una respuesta en formato JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING, description: "Breve análisis de la situación del stock." },
            priority: { type: Type.STRING, description: "Prioridad sugerida (ALTA, MEDIA, BAJA)." },
            emailSubject: { type: Type.STRING, description: "Asunto del correo para compras." },
            emailBody: { type: Type.STRING, description: "Cuerpo del correo solicitando la compra." },
            suggestedOrder: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  item: { type: Type.STRING },
                  suggestedQty: { type: Type.NUMBER }
                }
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error calling Gemini:", error);
    throw new Error("No se pudo generar el análisis de compras.");
  }
};