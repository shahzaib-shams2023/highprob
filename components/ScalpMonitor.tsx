
import React from 'react';
import { ScalpAlert } from '../types';

interface Props {
  alerts: ScalpAlert[];
  scanning: boolean;
}

export const ScalpMonitor: React.FC<Props> = ({ alerts, scanning }) => {
  return (
    <div className="bg-[#161b22] rounded-2xl border border-blue-900/30 h-full flex flex-col overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] group hover:border-blue-500/30 transition-all">
      <div className="p-4 border-b border-blue-900/20 flex items-center justify-between bg-gradient-to-r from-blue-950/40 to-transparent">
        <div className="flex flex-col">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-blue-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)] animate-pulse"></span>
            Scalp Pulse
          </h2>
          <span className="text-[8px] text-blue-300/40 font-black mt-1 uppercase tracking-tighter">Velocity Terminal v2.0</span>
        </div>
        <div className="px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20">
           <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest">REALTIME</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-blue-300/20 text-center p-8 opacity-40">
            <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <p className="font-black uppercase tracking-[0.3em] text-[10px]">Filtering Momentum</p>
            <p className="text-[8px] mt-2 font-mono italic">Waiting for 5M/15M convergence...</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="p-4 bg-blue-500/[0.03] border border-blue-500/10 rounded-xl hover:bg-blue-500/[0.06] hover:border-blue-500/30 transition-all animate-fadeIn relative overflow-hidden group/card">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl -mr-12 -mt-12 rounded-full group-hover/card:bg-blue-500/10 transition-all"></div>
              
              <div className="flex justify-between items-start relative z-10 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black uppercase tracking-tight text-base text-blue-400">
                      {alert.symbol.replace('USDT', '')}
                    </span>
                    <span className="text-[9px] font-black bg-blue-500 text-black px-1.5 py-0.5 rounded italic">
                      {alert.timeframe}
                    </span>
                  </div>
                  <p className="text-[9px] text-blue-300/40 font-bold uppercase tracking-tighter mt-1">Intraday Momentum</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black text-blue-400 flex items-center gap-1 justify-end">
                    {alert.confidence}%
                    <div className="flex gap-0.5 h-2">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className={`w-1 rounded-full ${i < 3 ? 'bg-blue-500' : 'bg-blue-500/20'}`}></div>
                      ))}
                    </div>
                  </div>
                  <span className="text-[7px] text-gray-500 font-black uppercase tracking-widest">CONFIDENCE_L1</span>
                </div>
              </div>

              <div className="p-3 bg-black/40 rounded-lg border border-blue-900/20 space-y-2 mb-3 backdrop-blur-sm">
                <div className="flex justify-between items-center text-[8px] border-b border-blue-900/30 pb-1.5 mb-1 text-blue-300/60 font-black uppercase italic tracking-widest">
                  <span>Execution Matrix</span>
                  <span>1:2 RR</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <p className="text-[7px] text-gray-500 uppercase font-bold mb-0.5">Entry</p>
                    <p className="text-[10px] text-white mono font-black">${parseFloat(alert.price).toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[7px] text-emerald-500/60 uppercase font-bold mb-0.5">Target</p>
                    <p className="text-[10px] text-emerald-400 mono font-black">${alert.plan.tp.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[7px] text-red-500/60 uppercase font-bold mb-0.5">Stop</p>
                    <p className="text-[10px] text-red-400 mono font-black">${alert.plan.sl.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[8px] text-gray-500 pt-1 border-t border-blue-900/10">
                <span className="font-black text-blue-300/30">RSI_METRIC: {alert.rsi.toFixed(1)}</span>
                <span className="mono bg-black/30 px-1 rounded">{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-3 bg-black/40 border-t border-blue-900/20">
        <div className="flex justify-between items-center text-[9px] text-blue-300/30 font-black uppercase tracking-widest italic">
          <span>HIGH_FREQ_MOD</span>
          <div className="flex gap-1">
            <span className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></span>
          </div>
        </div>
      </div>
    </div>
  );
};
