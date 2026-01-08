
import { KlineData, TimeframeDetail, StrategyPattern, TradingPlan, TradeGrade, StrategyAlert } from '../types';

export const calculateRSI = (data: number[], period: number = 14): number => {
  if (data.length <= period) return 50;
  let gains = 0; let losses = 0;
  for (let i = 1; i <= period; i++) {
    const change = data[i] - data[i - 1];
    if (change > 0) gains += change; else losses -= change;
  }
  let avgGain = gains / period; let avgLoss = losses / period;
  for (let i = period + 1; i < data.length; i++) {
    const change = data[i] - data[i - 1];
    avgGain = (avgGain * (period - 1) + (change > 0 ? change : 0)) / period;
    avgLoss = (avgLoss * (period - 1) + (change < 0 ? -change : 0)) / period;
  }
  return avgLoss === 0 ? 100 : 100 - 100 / (1 + (avgGain / avgLoss));
};

export const calculateEMA = (data: number[], period: number): number => {
  if (data.length === 0) return 0;
  const k = 2 / (period + 1);
  let ema = data[0];
  for (let i = 1; i < data.length; i++) {
    ema = data[i] * k + ema * (1 - k);
  }
  return ema;
};

export const calculateATR = (klines: KlineData[], period: number = 14): number => {
  if (klines.length < period + 1) return 0;
  const trs: number[] = [];
  for (let i = 1; i < klines.length; i++) {
    const h = klines[i].high;
    const l = klines[i].low;
    const pc = klines[i - 1].close;
    trs.push(Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc)));
  }
  return trs.slice(-period).reduce((a, b) => a + b, 0) / period;
};

export const detectTrendStructure = (klines: KlineData[]): 'Bullish' | 'Neutral' | 'Bearish' => {
  const closes = klines.map(k => k.close);
  const ema21 = calculateEMA(closes, 21);
  const ema50 = calculateEMA(closes, 50);
  const last = closes[closes.length - 1];
  if (last > ema21 && ema21 > ema50) return 'Bullish';
  if (last < ema21 && ema21 < ema50) return 'Bearish';
  return 'Neutral';
};

export const getAlphaTrade = (
  klines: KlineData[], 
  symbol: string, 
  btcTrend: 'Bullish' | 'Neutral' | 'Bearish'
): { 
  pattern: StrategyPattern, 
  confluence: number, 
  plan: TradingPlan,
  grade: TradeGrade,
  btcAligned: boolean
} | null => {
  if (klines.length < 50) return null;
  const curr = klines[klines.length - 1];
  const closes = klines.map(k => k.close);
  const trend = detectTrendStructure(klines);
  const rsi = calculateRSI(closes);
  const atr = calculateATR(klines);
  const ema21 = calculateEMA(closes, 21);
  
  let score = 0;
  const signals: string[] = [];
  let side: 'LONG' | 'SHORT' | null = null;
  let btcAligned = false;

  // LONG VALIDATION
  if (trend === 'Bullish' && rsi > 50 && rsi < 75) {
    if (btcTrend === 'Bullish') { btcAligned = true; score += 40; }
    score += 30; // Local Trend
    if (curr.close > curr.open) score += 10;
    if (score >= 60) side = 'LONG';
  }

  // SHORT VALIDATION
  if (!side && trend === 'Bearish' && rsi < 50 && rsi > 25) {
    if (btcTrend === 'Bearish') { btcAligned = true; score += 40; }
    score += 30; // Local Trend
    if (curr.close < curr.open) score += 10;
    if (score >= 60) side = 'SHORT';
  }

  if (side) {
    let grade: TradeGrade = 'SPECULATIVE';
    if (score >= 80 && btcAligned) grade = 'ALPHA';
    else if (score >= 70) grade = 'TACTICAL';

    const entry = curr.close;
    // Pullback entry logic: Wait for price to touch EMA21 for better R:R
    const optimalEntry = side === 'LONG' ? Math.max(ema21, curr.low) : Math.min(ema21, curr.high);
    
    const sl = side === 'LONG' ? entry - (atr * 1.8) : entry + (atr * 1.8);
    const tp1 = side === 'LONG' ? entry + (atr * 2) : entry - (atr * 2);
    const tp2 = side === 'LONG' ? entry + (atr * 4) : entry - (atr * 4);
    const tp3 = side === 'LONG' ? entry + (atr * 7) : entry - (atr * 7);

    return {
      pattern: { 
        name: grade === 'ALPHA' ? 'Master Trend' : 'Breakout', 
        side, 
        strength: grade === 'ALPHA' ? 'High' : 'Medium', 
        signals 
      },
      confluence: score,
      grade,
      btcAligned,
      plan: { entry, optimalEntry, sl, tp1, tp2, tp3, ratio: grade === 'ALPHA' ? "1:3+" : "1:2" }
    };
  }
  
  return null;
};

// Added to resolve missing export error in App.tsx
export const getVolumeAnalysis = (klines: KlineData[]): { rsi: number } => {
  const closes = klines.map(k => k.close);
  return {
    rsi: calculateRSI(closes)
  };
};
