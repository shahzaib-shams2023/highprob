
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { fetchAllTickers, fetchTopGainersFromTickers, fetchKlines } from './services/binanceService';
import { detectTrendStructure, getAlphaTrade, getVolumeAnalysis } from './services/indicators';
import { CoinData, StrategyAlert, Ticker24hr, ScalpAlert } from './types';
import { GainerCard } from './components/GainerCard';
import { StrategyMonitor } from './components/StrategyMonitor';
import { ScalpMonitor } from './components/ScalpMonitor';

const REFRESH_INTERVAL = 120000; 
const BATCH_DELAY_MS = 600; 

const App: React.FC = () => {
  const [topGainers, setTopGainers] = useState<CoinData[]>([]);
  const [strategyAlerts, setStrategyAlerts] = useState<StrategyAlert[]>([]);
  const [btcSentiment, setBtcSentiment] = useState<'Bullish' | 'Neutral' | 'Bearish'>('Neutral');
  const [btcPrice, setBtcPrice] = useState<string>('0');
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL / 1000);
  const [scanProgress, setScanProgress] = useState(0);
  
  const isComponentMounted = useRef(true);
  const isScanningRef = useRef(false);

  const runGlobalSurveillance = useCallback(async (allTickers: Ticker24hr[]) => {
    if (isScanningRef.current || allTickers.length === 0) return;
    isScanningRef.current = true;
    setScanning(true);
    setScanProgress(0);
    
    // First, fetch BTC for market sentiment
    let currentBtcTrend: 'Bullish' | 'Neutral' | 'Bearish' = 'Neutral';
    try {
      const btcKlines = await fetchKlines('BTCUSDT', '1h', 50);
      currentBtcTrend = detectTrendStructure(btcKlines);
      setBtcSentiment(currentBtcTrend);
      setBtcPrice(btcKlines[btcKlines.length - 1].close.toString());
    } catch (e) {
      console.warn("BTC sentiment fetch failed, proceeding with Neutral.");
    }

    const total = allTickers.length;
    let processed = 0;

    for (const ticker of allTickers) {
      if (!isComponentMounted.current) break;
      if (ticker.symbol === 'BTCUSDT') { processed++; continue; }
      
      try {
        const k1h = await fetchKlines(ticker.symbol, '1h', 50);
        if (k1h.length < 30) { processed++; continue; }

        const alphaResult = getAlphaTrade(k1h, ticker.symbol, currentBtcTrend);

        if (alphaResult) {
          const k15m = await fetchKlines(ticker.symbol, '15m', 30);
          const k5m = await fetchKlines(ticker.symbol, '5m', 30);
          
          const trend15m = k15m.length > 0 ? detectTrendStructure(k15m) : 'Neutral';
          const trend5m = k5m.length > 0 ? detectTrendStructure(k5m) : 'Neutral';

          setStrategyAlerts(prev => {
            const exists = prev.some(a => a.symbol === ticker.symbol && a.timeframe === '1H');
            if (exists) return prev;
            
            return [{
              id: `alpha-${ticker.symbol}-${Date.now()}`,
              symbol: ticker.symbol,
              timestamp: Date.now(),
              price: ticker.lastPrice,
              pattern: alphaResult.pattern,
              confluenceScore: alphaResult.confluence,
              grade: alphaResult.grade,
              btcAlignment: alphaResult.btcAligned,
              rsi: getVolumeAnalysis(k1h).rsi,
              timeframe: '1H',
              plan: alphaResult.plan,
              mtfTrends: { '5m': trend5m, '15m': trend15m, '1h': currentBtcTrend }
            }, ...prev].slice(0, 30);
          });
        }

        // Update Heatmap indicators for visible coins
        if (processed < 15) {
          const volAnalysis = getVolumeAnalysis(k1h);
          setTopGainers(prev => prev.map(c => 
            c.symbol === ticker.symbol ? { 
              ...c, 
              indicators: { 
                rsi: volAnalysis.rsi, 
                sparkline: k1h.slice(-24).map(k => k.close) 
              } 
            } : c
          ));
        }

      } catch (err: any) {
        if (err.message === "RATE_LIMIT_HIT") break;
      } finally {
        processed++;
        setScanProgress(Math.floor((processed / total) * 100));
        await new Promise(r => setTimeout(r, BATCH_DELAY_MS));
      }
    }
    setScanning(false);
    isScanningRef.current = false;
  }, []);

  const updateMarketData = useCallback(async () => {
    try {
      setLoading(true);
      const allTickers = await fetchAllTickers();
      if (!allTickers || allTickers.length === 0) return;

      const gainerTickers = fetchTopGainersFromTickers(allTickers);
      setTopGainers(gainerTickers.map(t => ({ ...t })));
      
      setCountdown(REFRESH_INTERVAL / 1000);
      runGlobalSurveillance(allTickers);
    } finally { setLoading(false); }
  }, [runGlobalSurveillance]);

  useEffect(() => {
    updateMarketData();
    const t1 = setInterval(updateMarketData, REFRESH_INTERVAL);
    const t2 = setInterval(() => setCountdown(p => (p > 0 ? p - 1 : 0)), 1000);
    return () => { isComponentMounted.current = false; clearInterval(t1); clearInterval(t2); };
  }, [updateMarketData]);

  return (
    <div className="min-h-screen flex flex-col text-[#eaecef] bg-[#0b0e11]">
      <header className="bg-[#1e2329]/90 backdrop-blur-xl border-b border-gray-800 sticky top-0 z-50 px-4 sm:px-8 py-3">
        <div className="max-w-[1900px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-5">
            <div className="bg-yellow-500 p-2.5 rounded-2xl shadow-[0_0_20px_rgba(234,179,8,0.3)]"><svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" /></svg></div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic leading-none">CryptoPulse <span className="text-yellow-500 underline decoration-yellow-500/30 underline-offset-4">Elite</span></h1>
              <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.3em] mt-1.5 flex items-center gap-2">Alpha-Grade Surveillance Grid</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className={`flex items-center gap-3 bg-black/40 px-4 py-2 rounded-2xl border ${btcSentiment === 'Bullish' ? 'border-emerald-500/30' : btcSentiment === 'Bearish' ? 'border-rose-500/30' : 'border-gray-800'}`}>
               <div className="flex flex-col items-start">
                 <span className="text-[8px] text-gray-500 font-black uppercase mb-0.5">Market_Anchor (BTC)</span>
                 <span className={`text-xs font-black mono ${btcSentiment === 'Bullish' ? 'text-emerald-400' : btcSentiment === 'Bearish' ? 'text-rose-400' : 'text-gray-400'}`}>
                    ${parseFloat(btcPrice).toLocaleString()} | {btcSentiment}
                 </span>
               </div>
            </div>

            <div className="flex items-center gap-4 bg-black/40 p-2 px-4 rounded-2xl border border-gray-800">
              <div className="text-right">
                <p className="text-[8px] text-gray-500 font-black uppercase mb-1">SCAN_VEC</p>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 transition-all duration-700 shadow-[0_0_5px_#eab308]" style={{ width: `${scanProgress}%` }}></div>
                  </div>
                  <p className="mono text-[10px] text-yellow-500 font-black">{scanProgress}%</p>
                </div>
              </div>
              <div className="h-10 w-[1px] bg-gray-800 mx-1"></div>
              <div className="text-right">
                <p className="text-[8px] text-gray-500 uppercase font-black">SYNC</p>
                <p className="mono text-white text-base font-black leading-none mt-0.5">{countdown}s</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1900px] w-full mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-9 space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-1 gap-6 min-h-[700px]">
            <StrategyMonitor alerts={strategyAlerts} scanning={scanning} />
          </div>
        </section>

        <aside className="lg:col-span-3">
          <div className="bg-[#1e2329] rounded-2xl border border-gray-800 flex flex-col h-full overflow-hidden shadow-2xl sticky top-24">
            <div className="p-4 border-b border-gray-800 bg-gray-800/20 flex justify-between items-center">
              <h2 className="text-sm font-black uppercase tracking-tighter">Market Depth</h2>
              <span className="text-[8px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded border border-emerald-500/20">LIVE</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {topGainers.map((coin) => <GainerCard key={coin.symbol} coin={coin} />)}
            </div>
          </div>
        </aside>
      </main>
      
      <footer className="bg-black/80 border-t border-gray-800 p-3 text-center">
         <p className="text-[8px] text-gray-700 font-black uppercase tracking-[0.5em]">System Logic: Alpha V9.2 Pulse - Use with Caution</p>
      </footer>
    </div>
  );
};

export default App;
