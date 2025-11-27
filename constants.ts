import { InventoryItem, UnitType, ProductGroup, StockMovement, MovementType, Account } from './types';

export const DEFAULT_ACCOUNTS: Account[] = [
  {
    username: 'admin',
    password: 'admin123',
    role: 'ADMIN',
    name: 'Soportec',
    email: 'soportecmr24@gmail.com'
  },
  {
    username: 'almacen',
    password: 'almacen123',
    role: 'ALMACEN',
    name: 'Operador Almacén',
    email: 'almacen@soportec.com'
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: '1',
    code: 'PT-MET-001',
    name: 'REJA DE SEGURIDAD 2x1M',
    unit: UnitType.UNITS,
    group: ProductGroup.FINISHED_GOOD,
    minStock: 5,
    currentStock: 8,
    price: 120.00
  },
  {
    id: '2',
    code: 'MP-ACE-015',
    name: 'LÁMINA ACERO CALIBRE 18',
    unit: UnitType.UNITS, // Using Units for sheets/laminas
    group: ProductGroup.RAW_MATERIAL,
    minStock: 50,
    currentStock: 12, // Low stock alert
    price: 45.50
  },
  {
    id: '3',
    code: 'IN-ELE-023',
    name: 'ELECTRODOS 6013 1/8"',
    unit: UnitType.KG,
    group: ProductGroup.SUPPLIES,
    minStock: 20,
    currentStock: 18, // Warning
    price: 5.50
  },
  {
    id: '4',
    code: 'PT-EST-002',
    name: 'ESTRUCTURA METÁLICA TIPO A',
    unit: UnitType.UNITS,
    group: ProductGroup.FINISHED_GOOD,
    minStock: 3,
    currentStock: 10,
    price: 350.00
  },
  {
    id: '5',
    code: 'MP-ANG-020',
    name: 'ÁNGULO HIERRO 1" x 1/8"',
    unit: UnitType.UNITS, // Using units for bars usually sold by unit length
    group: ProductGroup.RAW_MATERIAL,
    minStock: 30,
    currentStock: 5, // Critical
    price: 12.00
  },
  {
    id: '6',
    code: 'IN-DIS-005',
    name: 'DISCO DE CORTE 4 1/2"',
    unit: UnitType.UNITS,
    group: ProductGroup.SUPPLIES,
    minStock: 25,
    currentStock: 100,
    price: 2.50
  }
];

export const INITIAL_MOVEMENTS: StockMovement[] = [
  {
    id: 'm1',
    itemId: '2',
    itemName: 'LÁMINA ACERO CALIBRE 18',
    type: MovementType.IN,
    quantity: 100,
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
    reason: 'Compra Proveedor Aceros C.A.'
  },
  {
    id: 'm2',
    itemId: '2',
    itemName: 'LÁMINA ACERO CALIBRE 18',
    type: MovementType.OUT,
    quantity: 88,
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    reason: 'Producción Lote Rejas #45'
  },
  {
    id: 'm3',
    itemId: '4',
    itemName: 'ESTRUCTURA METÁLICA TIPO A',
    type: MovementType.IN,
    quantity: 5,
    date: new Date(Date.now() - 86400000).toISOString(),
    reason: 'Finalización de Trabajo'
  }
];