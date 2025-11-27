import React, { useState } from 'react';
import { InventoryItem } from '../types';
import { analyzeStockAndSuggestProcurement } from '../services/geminiService';
import { BrainCircuit, Loader2, Mail, CheckCircle, AlertOctagon } from 'lucide-react';

interface ProcurementAIProps {
  inventory: InventoryItem[];
}

const ProcurementAI: React.FC<ProcurementAIProps> = ({ inventory }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleAnalysis = async () => {
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await analyzeStockAndSuggestProcurement(inventory);
      setResult(data);
    } catch (err) {
      setError('Error al comunicarse con el servicio de IA. Verifique su API Key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-[#023E8A] flex items-center gap-2">
            <BrainCircuit className="text-purple-600" /> Asistente de Compras SIGEC IA
          </h2>
          <p className="text-gray-500 mt-2 max-w-2xl">
            Este módulo utiliza Inteligencia Artificial para analizar el stock de SIGEC, identificar riesgos críticos y redactar solicitudes de compra automáticas.
          </p>
        </div>
      </div>

      {!result && !loading && (
        <div className="bg-white p-12 rounded-lg shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <BrainCircuit size={32} />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Generar Análisis Inteligente</h3>
          <p className="text-gray-500 mb-6">El sistema escaneará {inventory.length} productos en busca de anomalías de stock.</p>
          <button
            onClick={handleAnalysis}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-md font-medium"
          >
            Iniciar Análisis de Inventario
          </button>
        </div>
      )}

      {loading && (
        <div className="bg-white p-12 rounded-lg shadow-sm border border-gray-100 text-center">
          <Loader2 className="w-10 h-10 text-purple-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Analizando patrones de consumo y niveles de stock con Gemini...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded border border-red-200 flex items-center gap-3">
          <AlertOctagon /> {error}
        </div>
      )}

      {result && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Analysis Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4 border-b pb-4">
              <h3 className="text-lg font-semibold text-gray-800">Diagnóstico del Sistema</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                result.priority === 'ALTA' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
              }`}>
                Prioridad: {result.priority || 'NORMAL'}
              </span>
            </div>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {result.analysis}
            </p>
            
            {result.suggestedOrder && (
              <div className="mt-6">
                <h4 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-3">Orden Sugerida</h4>
                <div className="bg-gray-50 rounded p-4">
                  <ul className="space-y-2">
                    {result.suggestedOrder.map((item: any, idx: number) => (
                      <li key={idx} className="flex justify-between items-center text-sm border-b border-gray-200 last:border-0 pb-2 last:pb-0">
                        <span className="font-medium text-gray-700">{item.item}</span>
                        <span className="text-purple-600 font-bold">Cant: {item.suggestedQty}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Email Draft Card */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-4 border-b pb-4">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Mail size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Borrador de Correo Generado</h3>
            </div>

            <div className="bg-gray-50 p-4 rounded border border-gray-200 flex-grow font-mono text-sm text-gray-700 whitespace-pre-wrap">
              <div className="mb-2">
                <span className="font-bold text-gray-900">Asunto:</span> {result.emailSubject}
              </div>
              <div className="h-px bg-gray-200 my-2"></div>
              {result.emailBody}
            </div>

            <div className="mt-4 flex gap-3">
              <button 
                onClick={() => alert("Correo enviado al sistema de tickets (Simulado)")}
                className="flex-1 py-2 bg-[#0077B6] text-white rounded hover:bg-[#023E8A] transition-colors flex justify-center items-center gap-2"
              >
                <CheckCircle size={16} /> Aprobar y Enviar
              </button>
               <button 
                onClick={handleAnalysis}
                className="px-4 py-2 border border-gray-300 text-gray-600 rounded hover:bg-gray-50 transition-colors"
              >
                Regenerar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProcurementAI;