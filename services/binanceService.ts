
import { Ticker24hr, KlineData } from '../types';

const BASE_URL = 'https://fapi.binance.com/fapi/v1';

// Increased gap and cooldown for better stability
const MIN_REQUEST_GAP = 500; 
let lastRequestTime = 0;
let isGlobalThrottled = false;
let throttleUntil = 0;

// Sequential execution lock
let requestQueue: Promise<any> = Promise.resolve();

const throttledFetch = async (url: string) => {
  return requestQueue = requestQueue.then(async () => {
    const now = Date.now();
    
    // Silence intentional cooldowns
    if (isGlobalThrottled && now < throttleUntil) {
      const error = new Error("RATE_LIMIT_HIT");
      (error as any).isCooldown = true;
      throw error;
    } else if (isGlobalThrottled) {
      isGlobalThrottled = false;
    }

    const timeSinceLast = now - lastRequestTime;
    if (timeSinceLast < MIN_REQUEST_GAP) {
      await new Promise(resolve => setTimeout(resolve, MIN_REQUEST_GAP - timeSinceLast));
    }
    
    try {
      const response = await fetch(url);
      lastRequestTime = Date.now();
      
      // Handle Rate Limit status codes
      if (response.status === 418 || response.status === 429) {
        isGlobalThrottled = true;
        // 2 minute mandatory pause if we hit a real limit
        throttleUntil = Date.now() + 120000; 
        throw new Error("RATE_LIMIT_HIT");
      }
      
      return response;
    } catch (error) {
      throw error;
    }
  });
};

export const fetchAllTickers = async (): Promise<Ticker24hr[]> => {
  try {
    const response = await throttledFetch(`${BASE_URL}/ticker/24hr`);
    if (!response.ok) return [];
    const data = await response.json();
    
    if (Array.isArray(data)) {
      // Very strict filter for high-volume coins to minimize total requests
      return data.filter(ticker => 
        ticker.symbol.endsWith('USDT') && 
        parseFloat(ticker.quoteVolume) > 30000000 // Only coins > $30M daily volume
      );
    }
    return [];
  } catch (error: any) {
    // Only log if it's NOT an intentional cooldown error
    if (!error.isCooldown) {
      console.warn("Binance API connectivity issue:", error.message);
    }
    return [];
  }
};

export const fetchTopGainersFromTickers = (tickers: Ticker24hr[]): Ticker24hr[] => {
  if (!Array.isArray(tickers)) return [];
  return [...tickers]
    .sort((a, b) => parseFloat(b.priceChangePercent) - parseFloat(a.priceChangePercent))
    .slice(0, 10);
};

export const fetchKlines = async (symbol: string, interval: string = '1h', limit: number = 210): Promise<KlineData[]> => {
  try {
    const response = await throttledFetch(`${BASE_URL}/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`);
    if (!response.ok) return [];
    const data = await response.json();
    
    if (!Array.isArray(data)) return [];

    return data.map((d: any) => ({
      time: d[0], open: parseFloat(d[1]), high: parseFloat(d[2]),
      low: parseFloat(d[3]), close: parseFloat(d[4]), volume: parseFloat(d[5]),
    }));
  } catch (error: any) {
    // Propagate rate limit hit so the engine can stop
    if (error.message === "RATE_LIMIT_HIT") throw error;
    return [];
  }
};
