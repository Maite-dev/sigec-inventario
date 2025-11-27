import React, { useState } from 'react';
import { StockMovement, MovementType } from '../types';
import { FileText, Download, Calendar, Filter } from 'lucide-react';

interface ReportsProps {
  movements: StockMovement[];
}

const Reports: React.FC<ReportsProps> = ({ movements }) => {
  // Default to first day of current month and today
  const date = new Date();
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).toISOString().split('T')[0];
  const today = new Date().toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(firstDay);
  const [endDate, setEndDate] = useState(today);

  // Filter Logic
  const filteredMovements = movements.filter(m => {
    const mDate = m.date.split('T')[0]; // Ensure comparison format YYYY-MM-DD
    return mDate >= startDate && mDate <= endDate;
  });

  const totalIn = filteredMovements.filter(m => m.type === MovementType.IN).reduce((acc, c) => acc + c.quantity, 0);
  const totalOut = filteredMovements.filter(m => m.type === MovementType.OUT).reduce((acc, c) => acc + c.quantity, 0);

  const handleDownloadPDF = () => {
    // Simulation of PDF generation
    const printContent = `
      REPORTE DE MOVIMIENTOS DE INVENTARIO - SIGEC
      --------------------------------------------
      Empresa: SoportecMR
      Rango: ${startDate} a ${endDate}
      
      Resumen:
      Total Entradas: ${totalIn}
      Total Salidas: ${totalOut}
      --------------------------------------------
    `;
    alert("Generando PDF...\n" + printContent);
    // In a real app, use jspdf or react-pdf here.
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#023E8A] flex items-center gap-2">
          <FileText className="text-[#0096C7]" /> Reportes y Análisis
        </h2>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row gap-4 items-end md:items-center justify-between border-b border-gray-100 pb-6 mb-6">
          <div className="flex gap-4">
             <div>
               <label className="block text-sm font-medium text-gray-600 mb-1">Desde</label>
               <div className="relative">
                 <input 
                   type="date" 
                   value={startDate} 
                   onChange={(e) => setStartDate(e.target.value)}
                   className="pl-3 pr-2 py-2 border rounded focus:ring-2 focus:ring-[#0096C7] outline-none text-sm"
                 />
               </div>
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-600 mb-1">Hasta</label>
               <div className="relative">
                 <input 
                   type="date" 
                   value={endDate} 
                   onChange={(e) => setEndDate(e.target.value)}
                   className="pl-3 pr-2 py-2 border rounded focus:ring-2 focus:ring-[#0096C7] outline-none text-sm"
                 />
               </div>
             </div>
             <div className="self-end">
               <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors flex items-center gap-2 text-sm font-medium">
                 <Filter size={16} /> Filtrar
               </button>
             </div>
          </div>

          <button 
            onClick={handleDownloadPDF}
            className="px-6 py-2.5 bg-red-600 text-white rounded hover:bg-red-700 transition-colors flex items-center gap-2 shadow-sm font-medium"
          >
            <Download size={18} /> Descargar PDF Semanal
          </button>
        </div>

        {/* Summary Boxes */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 p-4 rounded border border-green-100">
            <p className="text-sm text-green-700 font-medium">Total Entradas</p>
            <p className="text-3xl font-bold text-green-800">{totalIn}</p>
          </div>
          <div className="bg-red-50 p-4 rounded border border-red-100">
            <p className="text-sm text-red-700 font-medium">Total Salidas</p>
            <p className="text-3xl font-bold text-red-800">{totalOut}</p>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-700 mb-4">Detalle de Movimientos</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase">
              <tr>
                <th className="p-3 font-semibold border-b">Fecha</th>
                <th className="p-3 font-semibold border-b">Producto</th>
                <th className="p-3 font-semibold border-b">Tipo</th>
                <th className="p-3 font-semibold border-b text-right">Cantidad</th>
                <th className="p-3 font-semibold border-b">Motivo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredMovements.length > 0 ? (
                filteredMovements.map((mov) => (
                  <tr key={mov.id} className="hover:bg-gray-50">
                    <td className="p-3 text-gray-500 whitespace-nowrap">{mov.date.split('T')[0]}</td>
                    <td className="p-3 font-medium text-gray-800">{mov.itemName}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${mov.type === MovementType.IN ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {mov.type}
                      </span>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-gray-700">{mov.quantity}</td>
                    <td className="p-3 text-gray-600 truncate max-w-xs" title={mov.reason}>{mov.reason}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400 italic">No hay movimientos en el rango seleccionado</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;