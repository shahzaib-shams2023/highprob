
export interface Ticker24hr {
  symbol: string;
  priceChangePercent: string;
  lastPrice: string;
  quoteVolume: string;
  highPrice: string;
  lowPrice: string;
}

export interface CoinData extends Ticker24hr {
  indicators?: {
    rsi: number;
    sparkline?: number[];
  };
  isVolumeSurge?: boolean;
}

export interface KlineData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface MACDData {
  macd: number;
  signal: number;
  histogram: number;
}

export interface StrategyPattern {
  name: string;
  side: 'LONG' | 'SHORT';
  strength: 'High' | 'Medium';
  signals: string[];
}

export interface TradingPlan {
  entry: number;
  optimalEntry: number; // The "Wait for Pullback" price
  sl: number;
  tp1: number;
  tp2: number;
  tp3: number;
  ratio: string;
}

export type TradeGrade = 'ALPHA' | 'TACTICAL' | 'SPECULATIVE';

export interface StrategyAlert {
  id: string;
  symbol: string;
  timestamp: number;
  price: string;
  pattern: StrategyPattern;
  confluenceScore: number;
  grade: TradeGrade;
  btcAlignment: boolean;
  rsi: number;
  timeframe: string;
  plan: TradingPlan;
  mtfTrends: {
    '5m': 'Bullish' | 'Neutral' | 'Bearish';
    '15m': 'Bullish' | 'Neutral' | 'Bearish';
    '1h': 'Bullish' | 'Neutral' | 'Bearish';
  };
}

export interface ScalpAlert {
  id: string;
  symbol: string;
  timestamp: number;
  price: string;
  type: 'BULLISH' | 'BEARISH';
  timeframe: '5m' | '15m';
  rsi: number;
  plan: {
    entry: number;
    sl: number;
    tp: number;
    ratio: string;
  };
  confidence: number;
}

export interface VolumeAlert {
  id: string;
  symbol: string;
  timestamp: number;
  price: string;
  details: {
    '1h': TimeframeDetail;
    '4h': TimeframeDetail;
    '1d': TimeframeDetail;
  };
}

export interface TimeframeDetail {
  volRatio: number;
  isGreen: boolean;
  rsi: number;
}

// Added to resolve missing type error in BullishMonitor.tsx
export interface BullishAlert {
  id: string;
  symbol: string;
  timestamp: number;
  timeframe: string;
  pattern: {
    name: string;
    signals: string[];
  };
  trendStatus: 'Bullish' | 'Neutral' | 'Bearish';
  buyerInterest: number;
  rsi: number;
  plan: {
    entry: number;
    tp: number;
    sl: number;
  };
}

// Added to resolve missing type error in ExtremeMonitor.tsx
export interface ExtremeAlert {
  id: string;
  symbol: string;
  timestamp: number;
  side: 'LONG' | 'SHORT';
  conviction: number;
  pattern: string;
  price: string;
  rsi: number;
  plan: {
    entry: number;
    tp: number;
    sl: number;
  };
}
