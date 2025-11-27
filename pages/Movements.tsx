import React, { useState } from 'react';
import { InventoryItem, MovementType } from '../types';
import { ArrowDownCircle, ArrowUpCircle, Save, Calendar } from 'lucide-react';

interface MovementsProps {
  inventory: InventoryItem[];
  onAddMovement: (itemId: string, type: MovementType, qty: number, reason: string, date: string) => void;
}

const Movements: React.FC<MovementsProps> = ({ inventory, onAddMovement }) => {
  const [selectedItem, setSelectedItem] = useState('');
  const [type, setType] = useState<MovementType>(MovementType.IN);
  const [quantity, setQuantity] = useState<string>('');
  const [reason, setReason] = useState('');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem || !quantity || !reason || !date) return;

    onAddMovement(selectedItem, type, parseInt(quantity), reason, date);
    setSuccessMsg('Movimiento registrado correctamente');
    setQuantity('');
    setReason('');
    // Keep date as is or reset to today? Let's keep as is for faster sequential entry
    
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const currentItem = inventory.find(i => i.id === selectedItem);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-[#023E8A]">Registrar Movimiento</h2>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
        {successMsg && (
           <div className="mb-6 p-4 bg-green-50 text-green-700 rounded border border-green-200">
             {successMsg}
           </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Fecha del Movimiento</label>
              <div className="relative">
                <input 
                  type="date"
                  className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
                <Calendar className="absolute right-3 top-3 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>

            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Movimiento</label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setType(MovementType.IN)}
                  className={`flex-1 py-3 px-4 rounded flex items-center justify-center gap-2 border ${
                    type === MovementType.IN 
                      ? 'bg-green-50 border-green-500 text-green-700 ring-1 ring-green-500' 
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <ArrowDownCircle size={20} /> Entrada
                </button>
                <button
                  type="button"
                  onClick={() => setType(MovementType.OUT)}
                  className={`flex-1 py-3 px-4 rounded flex items-center justify-center gap-2 border ${
                    type === MovementType.OUT 
                      ? 'bg-red-50 border-red-500 text-red-700 ring-1 ring-red-500' 
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <ArrowUpCircle size={20} /> Salida
                </button>
              </div>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Producto</label>
              <select
                className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                required
              >
                <option value="">Seleccione un producto...</option>
                {inventory.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.code} - {item.name} (Stock: {item.currentStock})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cantidad</label>
              <input
                type="number"
                min="1"
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
              {currentItem && type === MovementType.OUT && (
                <p className="text-xs text-gray-500 mt-1">
                  Máximo disponible: {currentItem.currentStock}
                </p>
              )}
            </div>

            <div className="col-span-2 md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Motivo / Referencia</label>
              <textarea
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                rows={1}
                placeholder="Ej. Factura #123, OT #456..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#0077B6] text-white font-medium rounded hover:bg-[#023E8A] transition-colors flex items-center justify-center gap-2"
          >
            <Save size={20} /> Registrar Movimiento
          </button>
        </form>
      </div>
    </div>
  );
};

export default Movements;