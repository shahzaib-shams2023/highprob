
import React from 'react';
import { StrategyAlert } from '../types';

interface Props {
  alerts: StrategyAlert[];
  scanning: boolean;
}

const GradeBadge: React.FC<{ grade: string }> = ({ grade }) => {
  const styles = {
    ALPHA: 'bg-yellow-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.4)]',
    TACTICAL: 'bg-blue-500 text-white',
    SPECULATIVE: 'bg-gray-700 text-gray-300'
  }[grade] || 'bg-gray-800';
  
  return (
    <span className={`text-[10px] font-black px-2 py-0.5 rounded italic uppercase tracking-widest ${styles}`}>
      {grade}
    </span>
  );
};

export const StrategyMonitor: React.FC<Props> = ({ alerts, scanning }) => {
  return (
    <div className="bg-[#161b22] rounded-2xl border border-gray-800 h-full flex flex-col overflow-hidden shadow-2xl">
      <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-black/40">
        <div className="flex flex-col">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full bg-yellow-500 ${scanning ? 'animate-ping' : ''}`}></span>
            High-Prob Signal Matrix
          </h2>
          <span className="text-[8px] text-gray-500 font-black mt-1 uppercase">Alpha-Sync Surveillance</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-700 text-center p-8 opacity-40">
            <div className="w-16 h-16 mb-4 rounded-full border-2 border-dashed border-gray-700 flex items-center justify-center">
               <span className="text-2xl font-black">?</span>
            </div>
            <p className="font-black uppercase tracking-[0.3em] text-[10px]">Filtering for Alphas...</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className={`p-4 bg-white/[0.02] border ${alert.grade === 'ALPHA' ? 'border-yellow-500/40' : 'border-gray-800'} rounded-xl transition-all animate-fadeIn relative overflow-hidden group`}>
              {alert.grade === 'ALPHA' && (
                <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500 shadow-[2px_0_10px_rgba(234,179,8,0.5)]"></div>
              )}
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black uppercase tracking-tight text-lg text-white">
                      {alert.symbol.replace('USDT', '')}
                    </span>
                    <GradeBadge grade={alert.grade} />
                  </div>
                  <div className="flex gap-2 mt-2">
                    <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded ${alert.pattern.side === 'LONG' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                      {alert.pattern.side} Setup
                    </span>
                    {alert.btcAlignment && (
                      <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                        BTC_ALIGNED
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                   <div className="text-xs font-black text-gray-400">{alert.confluenceScore}% Conf</div>
                   <div className="text-[7px] text-gray-600 font-black uppercase tracking-widest mt-1">Confluence</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-black/40 rounded-xl border border-gray-800 shadow-inner">
                   <p className="text-[8px] text-yellow-500/60 uppercase font-black mb-1">Optimal Entry Zone</p>
                   <p className="text-sm text-yellow-500 mono font-black">${alert.plan.optimalEntry.toLocaleString()}</p>
                   <p className="text-[7px] text-gray-600 mt-1 uppercase font-bold">Wait for Pullback</p>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-gray-800 shadow-inner">
                   <p className="text-[8px] text-rose-500/60 uppercase font-black mb-1">Ironclad Stop</p>
                   <p className="text-sm text-rose-400 mono font-black">${alert.plan.sl.toLocaleString()}</p>
                   <p className="text-[7px] text-gray-600 mt-1 uppercase font-bold">ATR-Scaled</p>
                </div>
              </div>

              <div className="bg-black/60 rounded-xl p-3 border border-gray-800/50 space-y-3">
                 <div className="flex justify-between items-center text-[8px] font-black text-gray-500 uppercase tracking-[0.2em]">
                    <span>Scaling Profit Blocks</span>
                    <span className="text-emerald-500">RR {alert.plan.ratio}</span>
                 </div>
                 <div className="flex gap-1 h-1.5">
                    <div className="flex-1 bg-emerald-500/40 rounded-full"></div>
                    <div className="flex-1 bg-emerald-500/20 rounded-full"></div>
                    <div className="flex-1 bg-emerald-500/10 rounded-full"></div>
                 </div>
                 <div className="grid grid-cols-3 gap-2">
                    <div className="text-center">
                       <p className="text-[7px] text-gray-600 font-bold mb-1">TP1 (Core)</p>
                       <p className="text-[10px] text-white mono">${alert.plan.tp1.toLocaleString()}</p>
                    </div>
                    <div className="text-center border-x border-gray-800/40">
                       <p className="text-[7px] text-gray-600 font-bold mb-1">TP2 (Runner)</p>
                       <p className="text-[10px] text-white mono">${alert.plan.tp2.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                       <p className="text-[7px] text-gray-600 font-bold mb-1">TP3 (Moon)</p>
                       <p className="text-[10px] text-white mono">${alert.plan.tp3.toLocaleString()}</p>
                    </div>
                 </div>
              </div>

              <div className="flex justify-between items-center text-[9px] text-gray-600 mt-3 border-t border-gray-800/50 pt-2">
                <span className="font-bold">ID: {alert.id.split('-').pop()}</span>
                <span className="mono">{new Date(alert.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
