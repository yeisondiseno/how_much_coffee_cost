export const COFFEE_TYPES = [
  { id: "espresso" as const, emoji: "☕", nameKey: "espresso" },
  { id: "cappuccino" as const, emoji: "🤎", nameKey: "cappuccino" },
  { id: "latte" as const, emoji: "🥛", nameKey: "latte" },
  { id: "americano" as const, emoji: "🖤", nameKey: "americano" },
  { id: "mocha" as const, emoji: "🍫", nameKey: "mocha" },
  { id: "coldBrew" as const, emoji: "🧊", nameKey: "coldBrew" },
];

export type CoffeeId = (typeof COFFEE_TYPES)[number]["id"];

export const COFFEE_PRICES_USD: Record<CoffeeId, number> = {
  espresso: 2.5,
  cappuccino: 4.5,
  latte: 5,
  americano: 3,
  mocha: 5.5,
  coldBrew: 4,
};

/** Units per USD, used only when the daily rate feed is unavailable. */
export const FALLBACK_RATES = {
  USD: 1,
  EUR: 0.9365,
  GBP: 0.7842,
  COP: 3480,
  MXN: 19.93,
  BRL: 5.653,
  ARS: 1629,
  JPY: 161.8,
  CNY: 6.711,
  INR: 92.91,
  CAD: 1.437,
  AUD: 1.539,
  CHF: 0.8659,
  KRW: 1338,
};

export const FALLBACK_RATES_DATE = "2026-12-24T00:00:00.000Z";

export type CurrencyCode = keyof typeof FALLBACK_RATES;

export type ExchangeRates = Record<CurrencyCode, number>;

/** Returns null unless every supported currency has a usable rate. */
export const pickRates = (
  rates: Partial<Record<string, unknown>> | undefined,
): ExchangeRates | null => {
  const codes = Object.keys(FALLBACK_RATES) as CurrencyCode[];
  const valid = codes.every((code) => {
    const rate = rates?.[code];
    return typeof rate === "number" && Number.isFinite(rate) && rate > 0;
  });
  return valid
    ? (Object.fromEntries(
        codes.map((code) => [code, rates?.[code]]),
      ) as ExchangeRates)
    : null;
};

/** The visitor's own price wins over the converted U.S. reference price. */
export const getCupPrice = (
  coffee: CoffeeId,
  currency: CurrencyCode,
  customPrice: string,
  rates: ExchangeRates,
): number => {
  const own = Number.parseFloat(customPrice);
  return own > 0 ? own : COFFEE_PRICES_USD[coffee] * rates[currency];
};

/** The epsilon keeps 0.3 / 0.1 at 3 cups instead of 2. */
export const getCupCount = (amount: number, cupPrice: number): number =>
  Math.floor(amount / cupPrice + 1e-9);

export const getHabitCost = (cupsPerWeek: number, cupPrice: number) => {
  const year = cupsPerWeek * 52 * cupPrice;
  return { month: year / 12, year };
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  COP: "$",
  MXN: "$",
  BRL: "R$",
  ARS: "$",
  JPY: "¥",
  CNY: "¥",
  INR: "₹",
  CAD: "C$",
  AUD: "A$",
  CHF: "Fr",
  KRW: "₩",
};

export const CURRENCY_LOCALE: Record<CurrencyCode, string> = {
  USD: "en-US",
  EUR: "de-DE",
  GBP: "en-GB",
  COP: "es-CO",
  MXN: "es-MX",
  BRL: "pt-BR",
  ARS: "es-AR",
  JPY: "ja-JP",
  CNY: "zh-CN",
  INR: "en-IN",
  CAD: "en-CA",
  AUD: "en-AU",
  CHF: "de-CH",
  KRW: "ko-KR",
};

export const CURRENCY_OPTIONS: { value: CurrencyCode; label: string }[] = [
  { value: "USD", label: "🇺🇸 USD" },
  { value: "EUR", label: "🇪🇺 EUR" },
  { value: "GBP", label: "🇬🇧 GBP" },
  { value: "COP", label: "🇨🇴 COP" },
  { value: "MXN", label: "🇲🇽 MXN" },
  { value: "BRL", label: "🇧🇷 BRL" },
  { value: "ARS", label: "🇦🇷 ARS" },
  { value: "JPY", label: "🇯🇵 JPY" },
  { value: "CNY", label: "🇨🇳 CNY" },
  { value: "INR", label: "🇮🇳 INR" },
  { value: "CAD", label: "🇨🇦 CAD" },
  { value: "AUD", label: "🇦🇺 AUD" },
  { value: "CHF", label: "🇨🇭 CHF" },
  { value: "KRW", label: "🇰🇷 KRW" },
];

export function isZeroDecimalCurrency(code: CurrencyCode): boolean {
  return code === "JPY" || code === "KRW" || code === "COP";
}
