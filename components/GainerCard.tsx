
import React from 'react';
import { CoinData } from '../types';
import { RSIGauge } from './RSIGauge';
import { Sparkline } from './Sparkline';

interface Props {
  coin: CoinData;
}

export const GainerCard: React.FC<Props> = ({ coin }) => {
  const price = parseFloat(coin.lastPrice);
  const change = parseFloat(coin.priceChangePercent);

  return (
    <div className="bg-black/20 border border-gray-800/80 hover:border-yellow-500/40 transition-all rounded-xl p-4 relative overflow-hidden group">
      {coin.isVolumeSurge && (
        <div className="absolute top-0 right-0 bg-yellow-500 text-black text-[8px] font-black px-1.5 py-0.5 rounded-bl-lg z-10">
          VOL SURGE
        </div>
      )}
      
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center font-black text-xs text-yellow-500 border border-gray-700">
            {coin.symbol.charAt(0)}
          </div>
          <div>
            <h3 className="text-sm font-black text-white group-hover:text-yellow-400 transition-colors tracking-tight">
              {coin.symbol.replace('USDT', '')}
            </h3>
            <p className="text-[10px] text-gray-500 font-mono leading-none">
              ${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
            </p>
          </div>
        </div>
        <div className={`px-2 py-1 rounded text-[10px] font-black ${change >= 0 ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>
          {change >= 0 ? '+' : ''}{change.toFixed(2)}%
        </div>
      </div>

      <div className="mb-4">
        {coin.indicators?.sparkline ? (
          <div className="mt-2 mb-4 opacity-70 group-hover:opacity-100 transition-opacity">
            <Sparkline data={coin.indicators.sparkline} color={change >= 0 ? "#10b981" : "#f43f5e"} />
          </div>
        ) : (
          <div className="h-[30px] w-full bg-gray-800/20 rounded mb-4 animate-pulse"></div>
        )}
        
        {coin.indicators ? (
          <RSIGauge value={coin.indicators.rsi} />
        ) : (
          <div className="h-8 flex items-center justify-center text-[9px] text-gray-600 animate-pulse font-bold uppercase tracking-widest">Analyzing...</div>
        )}
      </div>
      
      <div className="flex justify-between items-center text-[8px] text-gray-600 border-t border-gray-800/50 pt-2 font-bold uppercase tracking-tighter">
        <span>Vol: {(parseFloat(coin.quoteVolume) / 1000000).toFixed(1)}M</span>
        <span className="text-gray-700">Hi: {parseFloat(coin.highPrice).toFixed(3)}</span>
      </div>
    </div>
  );
};
