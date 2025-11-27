import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { InventoryItem, User } from '../types';
import StockBadge from '../components/StockBadge';
import { Search, Download, RefreshCw, X, Eye, Edit } from 'lucide-react';

interface InventoryProps {
  items: InventoryItem[];
  user: User;
  onUpdateProduct: (item: InventoryItem) => void;
}

const ProductDetailModal: React.FC<{ item: InventoryItem | null, onClose: () => void }> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-fade-in">
        <div className="bg-[#0077B6] p-4 flex justify-between items-center text-white">
          <h3 className="font-bold text-lg">Detalle del Producto</h3>
          <button onClick={onClose} className="hover:bg-[#0096C7] p-1 rounded transition-colors"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold">Código</p>
            <p className="text-xl font-mono text-[#0077B6]">{item.code}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-bold">Nombre</p>
            <p className="text-gray-800 font-medium">{item.name}</p>
            {item.description && <p className="text-sm text-gray-600 mt-1 italic">{item.description}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div>
              <p className="text-xs text-gray-500 uppercase font-bold">Grupo</p>
              <p className="text-gray-700">{item.group}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold">Unidad</p>
              <p className="text-gray-700">{item.unit}</p>
            </div>
          </div>
          <div className="h-px bg-gray-200"></div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold">Stock Actual</p>
              <p className="text-2xl font-bold text-gray-900">{item.currentStock}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold">Stock Mínimo</p>
              <p className="text-lg text-gray-700">{item.minStock}</p>
            </div>
          </div>
           <div>
              <p className="text-xs text-gray-500 uppercase font-bold">Costo Unitario</p>
              <p className="text-gray-700">${item.price.toFixed(2)}</p>
            </div>
          <div className="pt-2">
             <StockBadge current={item.currentStock} min={item.minStock} />
          </div>
        </div>
        <div className="bg-gray-50 p-4 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 font-medium">Cerrar</button>
        </div>
      </div>
    </div>
  );
};

const EditProductModal: React.FC<{ item: InventoryItem | null, onClose: () => void, onSave: (item: InventoryItem) => void }> = ({ item, onClose, onSave }) => {
  const [formData, setFormData] = useState<InventoryItem | null>(null);

  useEffect(() => {
    if (item) setFormData({ ...item });
  }, [item]);

  if (!item || !formData) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => prev ? ({
      ...prev,
      [name]: name === 'minStock' || name === 'currentStock' || name === 'price' ? parseFloat(value) || 0 : value
    }) : null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      onSave(formData);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg overflow-hidden animate-fade-in">
        <div className="bg-[#0077B6] p-4 flex justify-between items-center text-white">
          <h3 className="font-bold text-lg">Editar Producto</h3>
          <button onClick={onClose} className="hover:bg-[#0096C7] p-1 rounded transition-colors"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Código</label>
                <input type="text" name="code" value={formData.code} onChange={handleChange} className="w-full p-2 border rounded" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Nombre</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Grupo</label>
                <input type="text" name="group" value={formData.group} onChange={handleChange} className="w-full p-2 border rounded" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Unidad</label>
                <input type="text" name="unit" value={formData.unit} onChange={handleChange} className="w-full p-2 border rounded" required />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Stock</label>
                <input type="number" name="currentStock" value={formData.currentStock} onChange={handleChange} className="w-full p-2 border rounded" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Mínimo</label>
                <input type="number" name="minStock" value={formData.minStock} onChange={handleChange} className="w-full p-2 border rounded" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1">Precio</label>
                <input type="number" name="price" step="0.01" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded" required />
              </div>
            </div>
          </div>
          <div className="bg-gray-50 p-4 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 font-medium">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-[#0077B6] text-white rounded hover:bg-[#023E8A] font-medium">Guardar Cambios</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Inventory: React.FC<InventoryProps> = ({ items, user, onUpdateProduct }) => {
  const [searchParams] = useSearchParams();
  const [filterType, setFilterType] = useState<'all' | 'critical' | 'out'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  // Auto-filter based on URL params from Dashboard
  useEffect(() => {
    const filter = searchParams.get('filter');
    if (filter === 'critical') setFilterType('critical');
    else if (filter === 'out') setFilterType('out');
    else setFilterType('all');
  }, [searchParams]);

  const filteredItems = items.filter(item => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.code.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesAlert = true;
    if (filterType === 'critical') {
      matchesAlert = item.currentStock <= item.minStock && item.currentStock > 0;
    } else if (filterType === 'out') {
      matchesAlert = item.currentStock <= 0;
    }

    return matchesSearch && matchesAlert;
  });

  const handleExport = () => {
    const headers = "Código,Nombre,Unidad,Grupo,Stock Mín,Stock Actual,Valor\n";
    const rows = filteredItems.map(item => 
      `${item.code},${item.name},${item.unit},${item.group},${item.minStock},${item.currentStock},${item.price}`
    ).join("\n");
    
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventario_sigec.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <ProductDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      <EditProductModal 
        item={editingItem} 
        onClose={() => setEditingItem(null)} 
        onSave={onUpdateProduct} 
      />

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-[#023E8A]">Control de Inventario</h2>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-[#0077B6] mb-4">
            {filterType === 'all' ? 'Inventario Completo' : filterType === 'critical' ? 'Alertas de Stock Bajo' : 'Productos Agotados'}
          </h3>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-2 flex-wrap">
               <button 
                onClick={() => window.location.reload()} 
                className="flex items-center gap-2 px-4 py-2 bg-[#0096C7] text-white rounded hover:bg-[#0077B6] transition-colors shadow-sm text-sm font-medium"
               >
                 <RefreshCw size={16} /> Actualizar
               </button>
               
               {user.role === 'ADMIN' && (
                 <button 
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors shadow-sm text-sm font-medium"
                 >
                   <Download size={16} /> CSV
                 </button>
               )}
               
               <div className="flex bg-gray-100 rounded p-1">
                 <button 
                   onClick={() => setFilterType('all')}
                   className={`px-3 py-1 text-xs font-medium rounded ${filterType === 'all' ? 'bg-white shadow text-[#0077B6]' : 'text-gray-500'}`}
                 >
                   Todos
                 </button>
                 <button 
                   onClick={() => setFilterType('critical')}
                   className={`px-3 py-1 text-xs font-medium rounded ${filterType === 'critical' ? 'bg-white shadow text-orange-600' : 'text-gray-500'}`}
                 >
                   Bajos
                 </button>
                  <button 
                   onClick={() => setFilterType('out')}
                   className={`px-3 py-1 text-xs font-medium rounded ${filterType === 'out' ? 'bg-white shadow text-red-600' : 'text-gray-500'}`}
                 >
                   Agotados
                 </button>
               </div>
            </div>

            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Buscar por código o nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0096C7] focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold border-b">Código</th>
                <th className="p-4 font-semibold border-b">Nombre</th>
                <th className="p-4 font-semibold border-b">Unidad</th>
                <th className="p-4 font-semibold border-b">Grupo</th>
                <th className="p-4 font-semibold border-b">Stock Mín.</th>
                <th className="p-4 font-semibold border-b">Stock Actual</th>
                <th className="p-4 font-semibold border-b">Estado</th>
                <th className="p-4 font-semibold border-b">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-sm font-medium text-[#0077B6]">{item.code}</td>
                    <td className="p-4 text-sm text-gray-800">{item.name}</td>
                    <td className="p-4 text-sm text-gray-600">{item.unit}</td>
                    <td className="p-4 text-sm text-gray-600">{item.group}</td>
                    <td className="p-4 text-sm text-gray-600">{item.minStock}</td>
                    <td className="p-4 text-sm font-bold text-gray-800">{item.currentStock}</td>
                    <td className="p-4">
                      <StockBadge current={item.currentStock} min={item.minStock} />
                    </td>
                    <td className="p-4 flex gap-2">
                      <button 
                        onClick={() => setSelectedItem(item)}
                        className="flex items-center gap-1 px-3 py-1 bg-[#0077B6] text-white text-xs rounded hover:bg-[#023E8A] transition-colors"
                      >
                         <Eye size={12} /> Ver
                      </button>
                      {user.role === 'ADMIN' && (
                        <button 
                          onClick={() => setEditingItem(item)}
                          className="flex items-center gap-1 px-3 py-1 bg-yellow-500 text-white text-xs rounded hover:bg-yellow-600 transition-colors"
                        >
                           <Edit size={12} /> Editar
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">
                    No se encontraron productos con el filtro actual
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-100 text-sm text-gray-500 flex justify-between">
          <span>Mostrando {filteredItems.length} registros</span>
          <span>Página 1 de 1</span>
        </div>
      </div>
    </div>
  );
};

export default Inventory;