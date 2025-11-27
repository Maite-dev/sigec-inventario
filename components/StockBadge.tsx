import React from 'react';

interface StockBadgeProps {
  current: number;
  min: number;
}

const StockBadge: React.FC<StockBadgeProps> = ({ current, min }) => {
  if (current <= 0) {
    return <span className="px-2 py-1 text-xs font-bold text-red-700 bg-red-100 rounded-full">Agotado</span>;
  }
  if (current <= min) {
    return <span className="px-2 py-1 text-xs font-bold text-red-600 bg-red-100 rounded-full">Crítico</span>;
  }
  if (current <= min * 1.5) {
    return <span className="px-2 py-1 text-xs font-bold text-yellow-700 bg-yellow-100 rounded-full">Bajo</span>;
  }
  return <span className="px-2 py-1 text-xs font-bold text-green-700 bg-green-100 rounded-full">Normal</span>;
};

export default StockBadge;