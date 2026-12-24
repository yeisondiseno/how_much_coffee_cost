import {
  FALLBACK_RATES,
  FALLBACK_RATES_DATE,
  pickRates,
  type ExchangeRates,
} from "@/lib/coffee-calc-data";

const RATES_URL = "https://open.er-api.com/v6/latest/USD";

export const getExchangeRates = async (): Promise<{
  rates: ExchangeRates;
  updatedAt: string;
}> => {
  try {
    const res = await fetch(RATES_URL, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    const data = await res.json();
    const rates = pickRates(data.rates);
    if (!rates) throw new Error(`Unusable response (HTTP ${res.status})`);

    return {
      rates,
      updatedAt: new Date(data.time_last_update_unix * 1000).toISOString(),
    };
  } catch (error) {
    console.error("Exchange rates unavailable, using fallback:", error);
    return { rates: FALLBACK_RATES, updatedAt: FALLBACK_RATES_DATE };
  }
};
