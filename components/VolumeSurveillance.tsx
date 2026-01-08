
import React from 'react';
import { VolumeAlert, TimeframeDetail } from '../types';

interface Props {
  alerts: VolumeAlert[];
  scanning: boolean;
  scanProgress: number;
}

const TimeframeBadge: React.FC<{ label: string; data: TimeframeDetail }> = ({ label, data }) => {
  const isHigh = data.volRatio > 2;
  const color = data.isGreen ? 'text-green-400' : 'text-red-400';
  
  return (
    <div className="flex flex-col flex-1 bg-black/40 p-2 rounded-lg border border-gray-800/50 group/item hover:border-yellow-500/20 transition-all">
      <span className="text-[8px] text-gray-600 font-black uppercase mb-1.5 tracking-widest">{label}</span>
      <div className="flex justify-between items-baseline">
        <span className={`text-xs font-black mono ${isHigh ? 'text-yellow-500' : 'text-gray-300'}`}>
          {data.volRatio.toFixed(1)}x
        </span>
        <span className={`text-[8px] mono font-bold ${color}`}>
          {data.rsi.toFixed(0)}
        </span>
      </div>
    </div>
  );
};

export const VolumeSurveillance: React.FC<Props> = ({ alerts, scanning, scanProgress }) => {
  return (
    <div className="bg-[#161b22] rounded-2xl border border-yellow-900/30 h-full flex flex-col overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] group hover:border-yellow-500/30 transition-all">
      <div className="p-4 border-b border-yellow-900/20 flex items-center justify-between bg-gradient-to-r from-yellow-950/40 to-transparent">
        <div className="flex flex-col">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-yellow-500 flex items-center gap-2">
            <span className="w-2.5 h-1.5 bg-yellow-500 rounded-full shadow-[0_0_10px_rgba(234,179,8,0.4)]"></span>
            Volume Flow
          </h2>
          <span className="text-[8px] text-yellow-500/40 font-black mt-1 uppercase tracking-tighter">Liquidity Surveillance v4.0</span>
        </div>
        <div className="text-right">
          <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Global_Status</p>
          <p className={`text-[9px] font-bold uppercase ${scanning ? 'text-yellow-500 animate-pulse' : 'text-green-500'}`}>
            {scanning ? `SCAN_VEC_${scanProgress}%` : 'STANDBY'}
          </p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-yellow-500/20 text-center p-8 opacity-40">
            <div className="w-16 h-16 mb-4 rounded-full border-2 border-dashed border-yellow-500/10 flex items-center justify-center relative">
              {scanning && (
                <div className="absolute inset-0 border-2 border-yellow-500/40 border-t-yellow-500 rounded-full animate-spin"></div>
              )}
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-ping"></div>
            </div>
            <p className="font-black uppercase tracking-[0.3em] text-[10px] text-yellow-500/60">Sampling Liquidity</p>
            <p className="text-[8px] mt-2 font-mono italic">Scanning 24H volume peaks...</p>
          </div>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="p-4 bg-yellow-500/[0.03] border border-yellow-500/10 rounded-xl hover:bg-yellow-500/[0.06] hover:border-yellow-500/30 transition-all animate-fadeIn group/card">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-black text-base text-white group-hover/card:text-yellow-500 transition-colors uppercase tracking-tight">
                    {alert.symbol.replace('USDT', '')}
                  </span>
                  <div className="flex gap-1">
                    {alert.details['1h'].volRatio > 3 && <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></div>}
                    {alert.details['4h'].volRatio > 2 && <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>}
                  </div>
                </div>
                <span className="text-[9px] text-gray-600 font-black mono tracking-widest bg-black/40 px-2 py-0.5 rounded border border-gray-800/50">
                  {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              
              <div className="flex gap-2 mb-3">
                <TimeframeBadge label="1H_RATIO" data={alert.details['1h']} />
                <TimeframeBadge label="4H_RATIO" data={alert.details['4h']} />
                <TimeframeBadge label="1D_RATIO" data={alert.details['1d']} />
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-gray-800/50">
                <div className="flex flex-col">
                  <span className="text-[8px] text-gray-600 font-black uppercase">Signal Price</span>
                  <span className="text-xs text-white mono font-black">${parseFloat(alert.price).toLocaleString()}</span>
                </div>
                <div className="flex flex-col items-end">
                   <span className="text-[8px] text-gray-600 font-black uppercase">Direction</span>
                   <span className={`text-[10px] font-black italic ${alert.details['1h'].isGreen ? 'text-green-400' : 'text-red-400'}`}>
                      {alert.details['1h'].isGreen ? 'BUY_PRESSURE' : 'SELL_PRESSURE'}
                   </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="p-3 bg-black/50 border-t border-yellow-900/20">
        <div className="flex justify-between text-[8px] text-yellow-500/30 font-black uppercase tracking-[0.2em] italic">
          <span>VOLUME_ENGINE_V4</span>
          <span className="mono">INV: {(scanProgress / 10).toFixed(1)}Hz</span>
        </div>
      </div>
    </div>
  );
};
