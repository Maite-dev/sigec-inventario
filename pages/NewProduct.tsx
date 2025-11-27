import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InventoryItem, UnitType, ProductGroup } from '../types';
import { Save, X, PackagePlus, Edit2 } from 'lucide-react';

interface NewProductProps {
  onAddProduct: (product: InventoryItem) => void;
}

const NewProduct: React.FC<NewProductProps> = ({ onAddProduct }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    unit: UnitType.UNITS as string,
    group: ProductGroup.RAW_MATERIAL as string,
    minStock: 0,
    currentStock: 0,
    price: 0
  });

  const [isCustomUnit, setIsCustomUnit] = useState(false);
  const [isCustomGroup, setIsCustomGroup] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'unit' && value === '__custom__') {
      setIsCustomUnit(true);
      setFormData(prev => ({ ...prev, unit: '' }));
      return;
    }
    if (name === 'group' && value === '__custom__') {
      setIsCustomGroup(true);
      setFormData(prev => ({ ...prev, group: '' }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: name === 'minStock' || name === 'currentStock' || name === 'price' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newProduct: InventoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData
    };

    onAddProduct(newProduct);
    navigate('/inventory');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <PackagePlus className="text-[#023E8A] w-8 h-8" />
        <h2 className="text-2xl font-bold text-[#023E8A]">Registrar Producto</h2>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Código *</label>
              <input
                type="text"
                name="code"
                placeholder="Ej. MP-ACE-001"
                required
                value={formData.code}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nombre del Producto *</label>
              <input
                type="text"
                name="name"
                placeholder="Ej. Lámina de Acero Cal 18"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
              />
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Descripción (Opcional)</label>
              <textarea
                name="description"
                placeholder="Detalles adicionales del producto..."
                rows={2}
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Unidad de Medida</label>
              {isCustomUnit ? (
                 <div className="relative">
                   <input
                    type="text"
                    name="unit"
                    placeholder="Escriba nueva unidad..."
                    value={formData.unit}
                    onChange={handleChange}
                    autoFocus
                    required
                    className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                  />
                  <button 
                    type="button" 
                    onClick={() => { setIsCustomUnit(false); setFormData(p => ({...p, unit: UnitType.UNITS}))}}
                    className="absolute right-2 top-3 text-gray-400 hover:text-gray-600"
                    title="Volver a la lista"
                  >
                    <X size={18} />
                  </button>
                 </div>
              ) : (
                <select
                  name="unit"
                  value={formData.unit}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                >
                  {Object.values(UnitType).map(u => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                  <option value="__custom__" className="font-bold text-[#0077B6]">+ Agregar nueva...</option>
                </select>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Grupo</label>
              {isCustomGroup ? (
                 <div className="relative">
                   <input
                    type="text"
                    name="group"
                    placeholder="Escriba nuevo grupo..."
                    value={formData.group}
                    onChange={handleChange}
                    autoFocus
                    required
                    className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                  />
                  <button 
                    type="button" 
                    onClick={() => { setIsCustomGroup(false); setFormData(p => ({...p, group: ProductGroup.RAW_MATERIAL}))}}
                    className="absolute right-2 top-3 text-gray-400 hover:text-gray-600"
                    title="Volver a la lista"
                  >
                    <X size={18} />
                  </button>
                 </div>
              ) : (
                <select
                  name="group"
                  value={formData.group}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded bg-white focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                >
                  {Object.values(ProductGroup).map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                  <option value="__custom__" className="font-bold text-[#0077B6]">+ Agregar nuevo...</option>
                </select>
              )}
            </div>
          </div>

          <div className="h-px bg-gray-200 my-4"></div>

          {/* Section 2: Stock & Valuation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock Inicial</label>
              <input
                type="number"
                name="currentStock"
                min="0"
                value={formData.currentStock}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Stock Mínimo (Alerta)</label>
              <input
                type="number"
                name="minStock"
                min="0"
                value={formData.minStock}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Costo Unitario ($)</label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 py-3 bg-[#0077B6] text-white font-medium rounded hover:bg-[#023E8A] transition-colors flex items-center justify-center gap-2"
            >
              <Save size={20} /> Guardar Producto
            </button>
            <button
              type="button"
              onClick={() => navigate('/inventory')}
              className="flex-1 py-3 bg-gray-200 text-gray-700 font-medium rounded hover:bg-gray-300 transition-colors flex items-center justify-center gap-2"
            >
              <X size={20} /> Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewProduct;