
import React from 'react';

interface Props {
  label: string;
  value: number;
  price: number;
}

export const IndicatorBadge: React.FC<Props> = ({ label, value, price }) => {
  const isAbove = price > value;
  return (
    <div className="flex flex-col items-center p-2 rounded bg-gray-800/50 border border-gray-700">
      <span className="text-[10px] uppercase font-bold text-gray-400">{label}</span>
      <span className={`text-xs font-mono font-medium ${isAbove ? 'text-green-400' : 'text-red-400'}`}>
        {value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
      </span>
    </div>
  );
};
