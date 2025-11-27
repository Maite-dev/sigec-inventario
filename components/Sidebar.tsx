import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  Package, 
  BarChart3, 
  Settings,
  BrainCircuit,
  PlusSquare,
  LogOut,
  UserCircle
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  user: User;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, onLogout }) => {
  // Define nav items with allowed roles
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard', allowedRoles: ['ADMIN', 'ALMACEN'] },
    { to: '/new-product', icon: PlusSquare, label: 'Registrar Producto', allowedRoles: ['ADMIN', 'ALMACEN'] },
    { to: '/inventory', icon: Package, label: 'Inventario', allowedRoles: ['ADMIN', 'ALMACEN'] },
    { to: '/movements', icon: ArrowRightLeft, label: 'Movimientos', allowedRoles: ['ADMIN', 'ALMACEN'] },
    { to: '/reports', icon: BarChart3, label: 'Reportes', allowedRoles: ['ADMIN', 'ALMACEN'] },
    { to: '/procurement', icon: BrainCircuit, label: 'Asistente IA', allowedRoles: ['ADMIN'] },
    // Settings allowed for both so they can change password
    { to: '/settings', icon: Settings, label: 'Configuración', allowedRoles: ['ADMIN', 'ALMACEN'] },
  ];

  const filteredNavItems = navItems.filter(item => 
    item.allowedRoles.includes(user.role)
  );

  return (
    <div className="w-64 h-screen bg-[#0077B6] text-white flex flex-col shadow-xl fixed left-0 top-0 z-10">
      <div className="p-6 border-b border-[#0096C7] flex items-center gap-3">
        <div className="bg-white p-1 rounded-lg shadow-sm">
          <img src="/Logo.png" alt="SIGEC Logo" className="w-8 h-8 object-contain" onError={(e) => e.currentTarget.style.display = 'none'} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-wider">SIGEC</h1>
          <p className="text-xs text-blue-200">Sistema Integrado de Gestión de Compras</p>
        </div>
      </div>

      <div className="px-6 py-4 bg-[#006da8] border-b border-[#0096C7] flex items-center gap-3">
        <UserCircle className="w-8 h-8 text-blue-200" />
        <div className="overflow-hidden">
          <p className="text-sm font-bold truncate">{user.name}</p>
          <p className="text-xs text-blue-300 uppercase tracking-wide">{user.role}</p>
        </div>
      </div>
      
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {filteredNavItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center px-6 py-3 transition-colors duration-200 ${
                    isActive 
                      ? 'bg-[#0096C7] text-white border-r-4 border-white' 
                      : 'text-blue-100 hover:bg-[#023E8A] hover:text-white'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-[#0096C7]">
        <button 
          onClick={onLogout}
          className="w-full flex items-center px-4 py-2 text-sm font-medium text-blue-100 hover:text-white hover:bg-[#023E8A] rounded transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Cerrar Sesión
        </button>
      </div>

      <div className="p-6 text-xs text-blue-200 text-center">
        <p className="font-semibold">Desarrollado por SoportecMR</p>
        <p>© 2025</p>
      </div>
    </div>
  );
};

export default Sidebar;