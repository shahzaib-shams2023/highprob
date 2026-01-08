
import React from 'react';
import { BullishAlert } from '../types';

interface Props {
  alerts: BullishAlert[];
  scanning: boolean;
}

const ConfluenceTag: React.FC<{ label: string }> = ({ label }) => (
  <span className="text-[7px] font-black border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded-sm uppercase tracking-tighter">
    {label}
  </span>
);

const PlanItem: React.FC<{ label: string; value: number; colorClass: string; subLabel: string }> = ({ label, value, colorClass, subLabel }) => (
  <div className="flex justify-between items-center py-1">
    <div className="flex flex-col">
      <span className="text-gray-500 font-black uppercase text-[8px] leading-none">{label}</span>
      <span className="text-[7px] text-gray-600 font-bold uppercase tracking-tighter mt-0.5">{subLabel}</span>
    </div>
    <span className={`mono font-black text-xs ${colorClass}`}>
      ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
    </span>
  </div>
);

export const BullishMonitor: React.FC<Props> = ({ alerts, scanning }) => {
  return (
    <div className="bg-[#161b22] rounded-2xl border border-emerald-900/30 h-full flex flex-col overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] group hover:border-emerald-500/30 transition-all">
      <div className="p-4 border-b border-emerald-900/20 flex items-center justify-between bg-gradient-to-r from-emerald-950/40 to-transparent">
        <div className="flex flex-col">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 ${scanning ? 'animate-ping' : ''}`}></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            Confluence Matrix
          </h2>
          <span className="text-[8px] text-emerald-300/40 font-black mt-1 uppercase tracking-tighter">Signal Confluence Engine v7.0</span>
        </div>
        <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
           <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest italic">TF_SYNCED</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-emerald-300/20 text-center p-8 opacity-40">
            <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <p className="font-black uppercase tracking-[0.3em] text-[10px]">Filtering Low Confluence</p>
            <p className="text-[8px] mt-2 font-mono italic">Awaiting ATR Scaled Breakout...</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="p-4 bg-emerald-500/[0.03] border border-emerald-500/20 rounded-xl hover:bg-emerald-500/[0.08] hover:border-emerald-500/40 transition-all animate-fadeIn relative overflow-hidden group/card shadow-inner">
              <div className="absolute top-0 right-0 p-1 flex items-center gap-1.5">
                <div className="text-[9px] font-black bg-black/60 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/40 mono shadow-lg">
                  {alert.timeframe}
                </div>
              </div>

              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black uppercase tracking-tight text-base text-white group-hover/card:text-emerald-400 transition-colors">
                      {alert.symbol.replace('USDT', '')}
                    </span>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500 text-black uppercase shadow-lg shadow-emerald-500/20">
                      {alert.pattern.name}
                    </span>
                  </div>
                  <div className="flex gap-1 mt-2 flex-wrap">
                    <div className={`text-[7px] font-black px-1.5 py-0.5 rounded bg-gray-900 border ${alert.trendStatus === 'Bullish' ? 'border-emerald-500/40 text-emerald-400' : 'border-gray-800 text-gray-500'} uppercase`}>
                      {alert.trendStatus}
                    </div>
                    {alert.pattern.signals.map(s => <ConfluenceTag key={s} label={s} />)}
                  </div>
                </div>
                <div className="text-right">
                   <div className="text-xs text-emerald-400 font-black mb-0.5">{alert.buyerInterest.toFixed(0)} CP</div>
                   <div className="flex gap-0.5 justify-end">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className={`w-1.5 h-3 rounded-sm ${i < (alert.buyerInterest / 20) ? 'bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]' : 'bg-emerald-900/50'}`}></div>
                      ))}
                   </div>
                   <p className="text-[7px] text-gray-600 font-bold mt-1 uppercase tracking-widest">CONFLUENCE</p>
                </div>
              </div>
              
              <div className="p-3 bg-black/60 rounded-xl border border-emerald-900/20 space-y-1 mb-3 shadow-xl backdrop-blur-sm">
                <div className="flex justify-between items-center border-b border-emerald-900/40 pb-2 mb-2">
                  <span className="text-[9px] text-emerald-500 font-black uppercase tracking-[0.2em] italic">ATR Volatility Scaled Plan</span>
                  <div className="px-2 py-0.5 bg-emerald-500/20 border border-emerald-500/30 rounded">
                    <span className="text-[8px] text-emerald-400 font-black">HIGH_CONVICTION</span>
                  </div>
                </div>
                <PlanItem label="Market Entry" subLabel="Immediate fill target" value={alert.plan.entry} colorClass="text-white" />
                <PlanItem label="Target Profit" subLabel="2.0x ATR Extension" value={alert.plan.tp} colorClass="text-emerald-400" />
                <PlanItem label="Stop Loss" subLabel="1.0x ATR Protection" value={alert.plan.sl} colorClass="text-red-400/80" />
              </div>

              <div className="flex justify-between items-center text-[8px] text-gray-600 mt-2">
                <div className="flex gap-3">
                  <span className="font-black uppercase text-emerald-400/30 underline decoration-emerald-500/20 decoration-2 underline-offset-4">RSI_FLOW: {alert.rsi.toFixed(1)}</span>
                </div>
                <span className="mono bg-black/40 px-2 py-0.5 rounded border border-gray-800/30 text-emerald-400/50">
                  {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-3 bg-black/50 border-t border-emerald-900/20">
        <div className="flex justify-between items-center">
           <span className="text-[8px] text-emerald-300/20 font-black uppercase tracking-[0.4em]">Strategic_Matrix_V7</span>
           <div className="h-1 w-12 bg-gray-800 rounded-full overflow-hidden">
             <div className="h-full bg-emerald-500/40 w-1/3 animate-pulse"></div>
           </div>
        </div>
      </div>
    </div>
  );
};
