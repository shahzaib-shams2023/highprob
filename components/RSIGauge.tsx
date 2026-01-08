
import React from 'react';

interface Props {
  value: number;
}

export const RSIGauge: React.FC<Props> = ({ value }) => {
  const getStatus = (v: number) => {
    if (v >= 70) return { label: 'Overbought', color: 'text-red-500', bg: 'bg-red-500' };
    if (v <= 30) return { label: 'Oversold', color: 'text-green-500', bg: 'bg-green-500' };
    return { label: 'Neutral', color: 'text-gray-400', bg: 'bg-blue-500' };
  };

  const status = getStatus(value);

  return (
    <div className="w-full">
      <div className="flex justify-between items-baseline mb-1">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">RSI (14)</span>
          <span className={`text-sm font-black mono ${status.color}`}>
            {value.toFixed(2)}
          </span>
        </div>
        <span className={`text-[9px] font-bold uppercase ${status.color} bg-gray-900 px-1.5 py-0.5 rounded border border-gray-800`}>
          {status.label}
        </span>
      </div>
      <div className="relative h-2 w-full bg-gray-900 rounded-full overflow-hidden border border-gray-800">
        {/* Zones */}
        <div className="absolute left-[30%] right-[30%] h-full bg-gray-700/20 border-x border-gray-700"></div>
        {/* Indicator */}
        <div 
          className={`absolute top-0 bottom-0 w-1.5 ${status.bg} shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-700 rounded-full`}
          style={{ left: `calc(${Math.min(100, Math.max(0, value))}% - 3px)` }}
        />
      </div>
      <div className="flex justify-between text-[8px] text-gray-600 mt-1 font-bold uppercase tracking-widest px-0.5">
        <span>0</span>
        <span>30</span>
        <span className="text-gray-700">50</span>
        <span>70</span>
        <span>100</span>
      </div>
    </div>
  );
};
