import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Movements from './pages/Movements';
import ProcurementAI from './pages/ProcurementAI';
import NewProduct from './pages/NewProduct';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';
import { INITIAL_INVENTORY, INITIAL_MOVEMENTS, DEFAULT_ACCOUNTS } from './constants';
import { InventoryItem, StockMovement, MovementType, User, Account } from './types';

function App() {
  // Authentication State
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('sigec_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Accounts persistence
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const savedAccounts = localStorage.getItem('sigec_accounts');
    return savedAccounts ? JSON.parse(savedAccounts) : DEFAULT_ACCOUNTS;
  });

  // Data State
  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const savedInventory = localStorage.getItem('sigec_inventory');
    return savedInventory ? JSON.parse(savedInventory) : INITIAL_INVENTORY;
  });

  const [movements, setMovements] = useState<StockMovement[]>(() => {
    const savedMovements = localStorage.getItem('sigec_movements');
    return savedMovements ? JSON.parse(savedMovements) : INITIAL_MOVEMENTS;
  });

  // Persistence Effects
  useEffect(() => {
    if (user) {
      localStorage.setItem('sigec_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('sigec_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('sigec_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('sigec_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('sigec_movements', JSON.stringify(movements));
  }, [movements]);

  // Handlers
  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleUpdatePassword = (username: string, newPass: string) => {
    const updatedAccounts = accounts.map(acc => 
      acc.username === username ? { ...acc, password: newPass } : acc
    );
    setAccounts(updatedAccounts);
    alert('Contraseña actualizada correctamente.');
  };

  const handleAddMovement = (itemId: string, type: MovementType, quantity: number, reason: string, date: string) => {
    // 1. Update Inventory
    const updatedInventory = inventory.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          currentStock: type === MovementType.IN 
            ? item.currentStock + quantity 
            : item.currentStock - quantity
        };
      }
      return item;
    });
    setInventory(updatedInventory);

    // 2. Add Movement Record
    const item = inventory.find(i => i.id === itemId);
    const newMovement: StockMovement = {
      id: Math.random().toString(36).substr(2, 9),
      itemId,
      itemName: item?.name || 'Unknown',
      type,
      quantity,
      date: date,
      reason
    };
    setMovements([newMovement, ...movements]);
  };

  const handleAddProduct = (product: InventoryItem) => {
    setInventory([...inventory, product]);
  };

  const handleUpdateProduct = (updatedProduct: InventoryItem) => {
    const updatedInventory = inventory.map(item => 
      item.id === updatedProduct.id ? updatedProduct : item
    );
    setInventory(updatedInventory);
  };

  const handleResetSystem = () => {
    setInventory(INITIAL_INVENTORY);
    setMovements(INITIAL_MOVEMENTS);
    alert('Sistema restaurado a valores iniciales de fábrica.');
  };

  const handleClearAll = () => {
    setInventory([]);
    setMovements([]);
    alert('Base de datos limpiada completamente.');
  };

  // Auth Guard
  if (!user) {
    return <Login onLogin={handleLogin} accounts={accounts} />;
  }

  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100 font-sans">
        <Sidebar user={user} onLogout={handleLogout} />
        
        <main className="flex-1 ml-64 p-8">
          <Routes>
            <Route path="/" element={<Dashboard inventory={inventory} movements={movements} />} />
            
            <Route path="/inventory" element={
              <Inventory items={inventory} user={user} onUpdateProduct={handleUpdateProduct} />
            } />
            
            <Route path="/new-product" element={
              <NewProduct onAddProduct={handleAddProduct} />
            } />
            
            <Route path="/movements" element={
              <Movements inventory={inventory} onAddMovement={handleAddMovement} />
            } />
            
            <Route path="/reports" element={<Reports movements={movements} />} />
            
            <Route path="/procurement" element={
               user.role === 'ADMIN' ? <ProcurementAI inventory={inventory} /> : <Navigate to="/" />
            } />
            
            <Route path="/settings" element={
              <Settings 
                onResetSystem={handleResetSystem} 
                onClearAll={handleClearAll} 
                user={user} 
                accounts={accounts}
                onUpdatePassword={handleUpdatePassword}
              />
            } />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;