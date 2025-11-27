export enum UnitType {
  UNITS = 'Unidades',
  KG = 'Kg',
  LITERS = 'Litros',
  BOXES = 'Cajas',
  METERS = 'Metros',
}

export enum ProductGroup {
  FINISHED_GOOD = 'Producto Terminado',
  RAW_MATERIAL = 'Materia Prima',
  SUPPLIES = 'Insumos',
}

export interface InventoryItem {
  id: string;
  code: string;
  name: string;
  description?: string;
  unit: string;
  group: string;
  minStock: number;
  currentStock: number;
  price: number;
}

export enum MovementType {
  IN = 'ENTRADA',
  OUT = 'SALIDA',
}

export interface StockMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: MovementType;
  quantity: number;
  date: string;
  reason: string;
}

export interface ProcurementAdvice {
  subject: string;
  body: string;
  priority: 'BAJA' | 'MEDIA' | 'ALTA';
  suggestedOrder: { item: string; quantity: number }[];
}

export type Role = 'ADMIN' | 'ALMACEN';

export interface User {
  username: string;
  role: Role;
  name: string;
  email?: string;
}

export interface Account extends User {
  password: string; // In a real app this should be hashed, but for localstorage app plain text is acceptable for MVP
}