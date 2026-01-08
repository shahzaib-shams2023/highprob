
import React from 'react';
import { ExtremeAlert } from '../types';

interface Props {
  title: string;
  side: 'LONG' | 'SHORT';
  alerts: ExtremeAlert[];
  color: 'emerald' | 'red';
}

export const ExtremeMonitor: React.FC<Props> = ({ title, side, alerts, color }) => {
  const accentClass = color === 'emerald' ? 'text-emerald-400' : 'text-red-400';
  const borderClass = color === 'emerald' ? 'border-emerald-900/30' : 'border-red-900/30';
  const bgClass = color === 'emerald' ? 'from-emerald-950/20' : 'from-red-950/20';
  const badgeClass = color === 'emerald' ? 'bg-emerald-500 text-black' : 'bg-red-500 text-white';

  return (
    <div className={`bg-[#161b22] rounded-2xl border ${borderClass} h-[800px] flex flex-col overflow-hidden shadow-2xl`}>
      <div className={`p-4 border-b ${borderClass} bg-gradient-to-r ${bgClass} to-transparent flex justify-between items-center`}>
        <div className="flex flex-col">
          <h2 className={`text-xs font-black uppercase tracking-widest ${accentClass} flex items-center gap-2`}>
            <span className={`w-2 h-2 rounded-full ${color === 'emerald' ? 'bg-emerald-500' : 'bg-red-500'} animate-pulse`}></span>
            {title}
          </h2>
          <span className="text-[8px] text-gray-500 font-bold uppercase mt-1">Institutional Order Flow</span>
        </div>
        <div className="px-2 py-0.5 rounded-full border border-gray-800 bg-black/40">
          <span className="text-[8px] font-black text-gray-400 uppercase">{alerts.length} ALERTS</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-20 grayscale">
             <div className={`w-12 h-12 rounded-full border-2 border-dashed ${borderClass} flex items-center justify-center mb-4`}>
                <div className={`w-3 h-3 rounded-full ${color === 'emerald' ? 'bg-emerald-500' : 'bg-red-500'} animate-ping`}></div>
             </div>
             <p className="text-[10px] font-black uppercase tracking-[0.3em]">No Extreme Divergence</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className={`p-4 bg-white/[0.02] border ${borderClass} rounded-xl hover:bg-white/[0.04] transition-all group animate-fadeIn`}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black uppercase tracking-tighter text-white">
                      {alert.symbol.replace('USDT', '')}
                    </span>
                    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded italic ${badgeClass}`}>
                      {alert.side} {alert.conviction}%
                    </span>
                  </div>
                  <p className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mt-1">Strategy: {alert.pattern}</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] text-white mono font-black">${parseFloat(alert.price).toLocaleString()}</p>
                   <p className="text-[7px] text-gray-600 font-black uppercase">RSI: {alert.rsi.toFixed(1)}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-2 bg-black/40 rounded-lg border border-gray-800/50 mb-2">
                <div className="text-center">
                   <p className="text-[7px] text-gray-600 font-black uppercase">Entry</p>
                   <p className="text-[9px] text-gray-300 mono font-bold">${alert.plan.entry.toLocaleString()}</p>
                </div>
                <div className="text-center border-x border-gray-800/50">
                   <p className="text-[7px] text-emerald-500/60 font-black uppercase">Target</p>
                   <p className="text-[9px] text-emerald-400 mono font-bold">${alert.plan.tp.toLocaleString()}</p>
                </div>
                <div className="text-center">
                   <p className="text-[7px] text-red-500/60 font-black uppercase">Stop</p>
                   <p className="text-[9px] text-red-400 mono font-bold">${alert.plan.sl.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex gap-1">
                   {[...Array(4)].map((_, i) => (
                     <div key={i} className={`w-2 h-1 rounded-full ${i < (alert.conviction / 25) ? (color === 'emerald' ? 'bg-emerald-500' : 'bg-red-500') : 'bg-gray-800'}`}></div>
                   ))}
                </div>
                <span className="text-[7px] text-gray-700 font-black mono">{new Date(alert.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-3 bg-black/40 border-t border-gray-800 text-center">
         <p className="text-[8px] text-gray-600 font-black uppercase tracking-[0.5em]">Extreme Threshold V6.0</p>
      </div>
    </div>
  );
};
