import React from 'react';
import { useNavigate } from 'react-router-dom';
import { InventoryItem, StockMovement, MovementType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { AlertTriangle, Package, XCircle } from 'lucide-react';

interface DashboardProps {
  inventory: InventoryItem[];
  movements: StockMovement[];
}

const Dashboard: React.FC<DashboardProps> = ({ inventory, movements }) => {
  const navigate = useNavigate();
  const totalItems = inventory.length;
  const lowStockItems = inventory.filter(i => i.currentStock <= i.minStock && i.currentStock > 0).length;
  const outOfStockItems = inventory.filter(i => i.currentStock <= 0).length;
  
  // Data for Group Pie Chart
  const groupDataMap = inventory.reduce((acc, curr) => {
    acc[curr.group] = (acc[curr.group] || 0) + curr.currentStock;
    return acc;
  }, {} as Record<string, number>);
  
  const pieData = Object.keys(groupDataMap).map(key => ({
    name: key,
    value: groupDataMap[key]
  }));

  // Data for Monthly Movements Bar Chart
  const monthlyMovements = movements.reduce((acc, curr) => {
    const date = new Date(curr.date);
    const monthKey = date.toLocaleString('es-ES', { month: 'short', year: 'numeric' }); // E.g. "ene 2025"
    
    if (!acc[monthKey]) {
      acc[monthKey] = { name: monthKey, entrada: 0, salida: 0 };
    }

    if (curr.type === MovementType.IN) {
      acc[monthKey].entrada += curr.quantity;
    } else {
      acc[monthKey].salida += curr.quantity;
    }
    return acc;
  }, {} as Record<string, { name: string, entrada: number, salida: number }>);

  // Sort by date (mocking sort by simply taking keys, in real app need proper date sort)
  const barData = Object.values(monthlyMovements); 

  const COLORS = ['#0077B6', '#00B4D8', '#90E0EF', '#CAF0F8'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#023E8A]">Panel General SIGEC</h2>
      
      {/* Cards - Clickable for filtering */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          onClick={() => navigate('/inventory')}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="p-3 bg-blue-100 rounded-full text-blue-600 mr-4">
            <Package size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Productos</p>
            <p className="text-2xl font-bold text-gray-800">{totalItems}</p>
          </div>
        </div>

        <div 
          onClick={() => navigate('/inventory?filter=critical')}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="p-3 bg-orange-100 rounded-full text-orange-600 mr-4">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Alertas Stock</p>
            <p className="text-2xl font-bold text-gray-800">{lowStockItems}</p>
          </div>
        </div>

        <div 
          onClick={() => navigate('/inventory?filter=out')}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="p-3 bg-red-100 rounded-full text-red-600 mr-4">
            <XCircle size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Sin Stock</p>
            <p className="text-2xl font-bold text-gray-800">{outOfStockItems}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-96">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Entradas vs Salidas (Por Mes)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={barData.length > 0 ? barData : [{name: 'Actual', entrada: 0, salida: 0}]}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="entrada" fill="#48bb78" name="Entradas" />
              <Bar dataKey="salida" fill="#f56565" name="Salidas" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-96">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Distribución por Grupo</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;