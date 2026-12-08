export interface ExchangeRateState {
  cnyToUsd: number;
  usdToCny: number;
  source: 'live' | 'fallback';
  updatedAt: string;
}

const DEFAULT_CNY_TO_USD = 0.138; // ~7.25 CNY per USD

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, cache: 'no-store' });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchLiveCnyToUsdRate(): Promise<ExchangeRateState> {
  // Primary: open.er-api.com (CORS-friendly, real-time daily FX rates, no key required)
  try {
    const res = await fetchWithTimeout('https://open.er-api.com/v6/latest/CNY');
    if (res.ok) {
      const data = await res.json();
      const rate = Number(data?.rates?.USD);
      if (Number.isFinite(rate) && rate > 0) {
        return {
          cnyToUsd: rate,
          usdToCny: Number((1 / rate).toFixed(4)),
          source: 'live',
          updatedAt: data.time_last_update_utc
            ? new Date(data.time_last_update_utc).toISOString().slice(0, 10)
            : new Date().toISOString().slice(0, 10),
        };
      }
    }
  } catch {
    // Try secondary provider
  }

  // Secondary: Frankfurter ECB FX API
  try {
    const res = await fetchWithTimeout('https://api.frankfurter.app/latest?from=CNY&to=USD');
    if (res.ok) {
      const data = await res.json();
      const rate = Number(data?.rates?.USD);
      if (Number.isFinite(rate) && rate > 0) {
        return {
          cnyToUsd: rate,
          usdToCny: Number((1 / rate).toFixed(4)),
          source: 'live',
          updatedAt: data.date || new Date().toISOString().slice(0, 10),
        };
      }
    }
  } catch {
    // Fall back to default reference rate
  }

  return {
    cnyToUsd: DEFAULT_CNY_TO_USD,
    usdToCny: Number((1 / DEFAULT_CNY_TO_USD).toFixed(4)),
    source: 'fallback',
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

/**
 * Converts RMB price to USD using the live exchange rate and rounds UP to the nearest 100.
 * Example: 48,158 * 0.138 = 6,645.80 -> $6,700
 */
export function convertRmbToUsdCeil100(rmbAmount: number, cnyToUsdRate: number): number {
  if (!Number.isFinite(rmbAmount) || rmbAmount <= 0) return 0;
  const rawUsd = rmbAmount * cnyToUsdRate;
  return Math.ceil(rawUsd / 100) * 100;
}
