import React, { useState } from 'react';
import { Lock, User, AlertCircle, HelpCircle, X, ShieldAlert } from 'lucide-react';
import { User as UserType, Account } from '../types';

interface LoginProps {
  onLogin: (user: UserType) => void;
  accounts: Account[];
}

const Login: React.FC<LoginProps> = ({ onLogin, accounts }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  // Find admin email for the forgot password modal
  const adminEmail = accounts.find(a => a.role === 'ADMIN')?.email || 'Soporte Técnico';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const account = accounts.find(acc => acc.username === username && acc.password === password);

    if (account) {
      onLogin({ username: account.username, role: account.role, name: account.name, email: account.email });
    } else {
      setError('Credenciales inválidas. Intente nuevamente.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
            <div className="bg-orange-500 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <ShieldAlert size={20} /> Recuperación de Acceso
              </h3>
              <button onClick={() => setShowForgotModal(false)} className="hover:bg-orange-600 p-1 rounded transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 text-center">
              <div className="bg-orange-50 text-orange-700 p-4 rounded-lg mb-4 text-sm text-left">
                <p className="font-bold mb-1">Medida de Seguridad</p>
                <p>Para evitar accesos no autorizados (Phishing), este sistema no envía correos automatizados de recuperación.</p>
              </div>
              <p className="text-gray-700 mb-4">
                Si ha olvidado su contraseña, debe solicitar el restablecimiento directamente al Administrador del sistema.
              </p>
              <div className="bg-gray-100 p-4 rounded border border-gray-200">
                <p className="text-xs text-gray-500 uppercase font-bold mb-1">Contacto del Administrador</p>
                <p className="text-lg font-bold text-[#0077B6]">{adminEmail}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 flex justify-center">
              <button 
                onClick={() => setShowForgotModal(false)}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 font-medium"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg w-full max-w-md overflow-hidden">
        <div className="bg-[#0077B6] p-8 text-center">
          <div className="flex justify-center mb-4">
             <div className="bg-white p-4 rounded-xl shadow-lg">
                <img src="/Logo.png" alt="SIGEC Logo" className="w-16 h-16 object-contain" />
             </div>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-wider mt-4">SIGEC</h1>
          <p className="text-blue-100 mt-2">Sistema de Gestión de Inventario</p>
        </div>

        <div className="p-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-6 text-center">Iniciar Sesión</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Usuario</label>
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                  placeholder="Ingrese su usuario"
                />
                <User className="absolute left-3 top-2.5 text-gray-400" size={18} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0096C7] focus:outline-none"
                  placeholder="Ingrese su contraseña"
                />
                <Lock className="absolute left-3 top-2.5 text-gray-400" size={18} />
              </div>
              <div className="flex justify-end mt-1">
                <button 
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs text-[#0077B6] hover:underline flex items-center gap-1"
                >
                  <HelpCircle size={12} /> ¿Olvidaste tu contraseña?
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#0077B6] text-white font-bold rounded-lg hover:bg-[#023E8A] transition-colors shadow-md"
            >
              Entrar
            </button>
          </form>

                    
          <div className="mt-4 text-center text-xs text-gray-400">
             Desarrollado por SoportecMR © 2025
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;