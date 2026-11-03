import { CurrencyCode } from '../types';
import { useState, useEffect, useCallback } from 'react';

export interface CurrencyMetadata {
  code: CurrencyCode;
  symbol: string;
  name: string;
  label: string;
  flag: string;
  country: string;
  locale: string;
}

export const ALL_CURRENCIES: CurrencyCode[] = [
  'EUR',
  'USD',
  'GBP',
  'CHF',
  'AUD',
  'CAD',
  'JPY',
  'SGD'
];

export const CURRENCY_METADATA: Record<CurrencyCode, CurrencyMetadata> = {
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', label: 'EUR (€)', flag: '🇪🇺', country: 'European Union (Base)', locale: 'de-DE' },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', label: 'USD ($)', flag: '🇺🇸', country: 'United States', locale: 'en-US' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', label: 'GBP (£)', flag: '🇬🇧', country: 'United Kingdom', locale: 'en-GB' },
  CHF: { code: 'CHF', symbol: 'CHF ', name: 'Swiss Franc', label: 'CHF (Fr.)', flag: '🇨🇭', country: 'Switzerland', locale: 'de-CH' },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', label: 'AUD (A$)', flag: '🇦🇺', country: 'Australia', locale: 'en-AU' },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', label: 'CAD (C$)', flag: '🇨🇦', country: 'Canada', locale: 'en-CA' },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', label: 'JPY (¥)', flag: '🇯🇵', country: 'Japan', locale: 'ja-JP' },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', label: 'SGD (S$)', flag: '🇸🇬', country: 'Singapore', locale: 'en-SG' },
};

// Default fallback baseline rates against 1 EUR (ensures zero downtime if offline)
export const DEFAULT_EXCHANGE_RATES: Record<CurrencyCode, number> = {
  EUR: 1.0,
  USD: 1.116,
  GBP: 0.834,
  CHF: 0.920,
  AUD: 1.588,
  CAD: 1.559,
  JPY: 175.8,
  SGD: 1.426,
};

// Active in-memory rates dictionary
export let activeExchangeRates: Record<CurrencyCode, number> = { ...DEFAULT_EXCHANGE_RATES };

// Backward-compatible EXCHANGE_RATES export
export const EXCHANGE_RATES: Record<CurrencyCode, { symbol: string; rateFromEUR: number; label: string }> = {
  EUR: { symbol: '€', rateFromEUR: DEFAULT_EXCHANGE_RATES.EUR, label: 'EUR (€)' },
  USD: { symbol: '$', rateFromEUR: DEFAULT_EXCHANGE_RATES.USD, label: 'USD ($)' },
  GBP: { symbol: '£', rateFromEUR: DEFAULT_EXCHANGE_RATES.GBP, label: 'GBP (£)' },
  CHF: { symbol: 'CHF ', rateFromEUR: DEFAULT_EXCHANGE_RATES.CHF, label: 'CHF (Fr.)' },
  AUD: { symbol: 'A$', rateFromEUR: DEFAULT_EXCHANGE_RATES.AUD, label: 'AUD (A$)' },
  CAD: { symbol: 'C$', rateFromEUR: DEFAULT_EXCHANGE_RATES.CAD, label: 'CAD (C$)' },
  JPY: { symbol: '¥', rateFromEUR: DEFAULT_EXCHANGE_RATES.JPY, label: 'JPY (¥)' },
  SGD: { symbol: 'S$', rateFromEUR: DEFAULT_EXCHANGE_RATES.SGD, label: 'SGD (S$)' },
};

function syncExchangeRatesExport(rates: Record<CurrencyCode, number>) {
  for (const code of ALL_CURRENCIES) {
    if (rates[code] && EXCHANGE_RATES[code]) {
      EXCHANGE_RATES[code].rateFromEUR = rates[code];
    }
  }
}

export interface ExchangeRateStatus {
  rates: Record<CurrencyCode, number>;
  isLive: boolean;
  isLoading: boolean;
  lastUpdatedUtc: string;
  lastFetchedAt: number;
  provider: string;
  error: string | null;
}

const STORAGE_KEY = 'aurelia_exchangerate_api_v1';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour TTL for market rate cache

let currentStatus: ExchangeRateStatus = {
  rates: { ...DEFAULT_EXCHANGE_RATES },
  isLive: false,
  isLoading: false,
  lastUpdatedUtc: 'Standard Baseline',
  lastFetchedAt: 0,
  provider: 'ExchangeRate-API',
  error: null,
};

// Subscribers set for real-time reactivity across React components
const subscribers = new Set<(status: ExchangeRateStatus) => void>();

function notifySubscribers() {
  subscribers.forEach((cb) => {
    try {
      cb({ ...currentStatus });
    } catch (e) {
      console.error('[Currency] Subscriber callback error:', e);
    }
  });
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('aurelia:currency-rates-updated', { detail: currentStatus }));
  }
}

// Initialize from localStorage cache if present
if (typeof window !== 'undefined') {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.rates && typeof parsed.rates === 'object') {
        const merged: Record<CurrencyCode, number> = { ...DEFAULT_EXCHANGE_RATES };
        for (const code of ALL_CURRENCIES) {
          if (typeof parsed.rates[code] === 'number' && parsed.rates[code] > 0) {
            merged[code] = parsed.rates[code];
          }
        }
        activeExchangeRates = merged;
        syncExchangeRatesExport(merged);
        currentStatus = {
          rates: merged,
          isLive: true,
          isLoading: false,
          lastUpdatedUtc: parsed.lastUpdatedUtc || 'Cached Feed',
          lastFetchedAt: parsed.lastFetchedAt || Date.now(),
          provider: 'ExchangeRate-API',
          error: null,
        };
      }
    }
  } catch (err) {
    console.warn('[Currency] Failed to read cached rates:', err);
  }
}

/**
 * Fetch real-time exchange rates from ExchangeRate-API (open.er-api.com)
 */
export async function fetchLiveExchangeRates(force: boolean = false): Promise<ExchangeRateStatus> {
  const now = Date.now();
  if (!force && currentStatus.isLive && (now - currentStatus.lastFetchedAt) < CACHE_TTL_MS) {
    return currentStatus;
  }

  currentStatus = { ...currentStatus, isLoading: true, error: null };
  notifySubscribers();

  try {
    const res = await fetch('https://open.er-api.com/v6/latest/EUR', {
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`ExchangeRate-API returned HTTP ${res.status}`);
    }

    const data = await res.json();
    if (data.result !== 'success' || !data.rates) {
      throw new Error(data['error-type'] || 'Failed to parse rates from ExchangeRate-API');
    }

    const newRates: Record<CurrencyCode, number> = { ...DEFAULT_EXCHANGE_RATES };
    for (const code of ALL_CURRENCIES) {
      if (typeof data.rates[code] === 'number') {
        newRates[code] = data.rates[code];
      }
    }

    activeExchangeRates = newRates;
    syncExchangeRatesExport(newRates);

    currentStatus = {
      rates: newRates,
      isLive: true,
      isLoading: false,
      lastUpdatedUtc: data.time_last_update_utc || new Date().toUTCString(),
      lastFetchedAt: now,
      provider: 'ExchangeRate-API',
      error: null,
    };

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          rates: newRates,
          lastUpdatedUtc: currentStatus.lastUpdatedUtc,
          lastFetchedAt: now,
        }));
      } catch (storageErr) {
        console.warn('[Currency] Could not write rates to localStorage:', storageErr);
      }
    }

    notifySubscribers();
    return currentStatus;
  } catch (err: any) {
    console.error('[Currency] Real-time rates fetch failed, keeping active rates:', err);
    currentStatus = {
      ...currentStatus,
      isLoading: false,
      error: err?.message || 'Could not fetch live rates',
    };
    notifySubscribers();
    return currentStatus;
  }
}

/**
 * React hook for live ExchangeRate-API integration in components
 */
export function useExchangeRates() {
  const [status, setStatus] = useState<ExchangeRateStatus>(() => ({ ...currentStatus }));

  useEffect(() => {
    const handleUpdate = (updated: ExchangeRateStatus) => {
      setStatus({ ...updated });
    };

    subscribers.add(handleUpdate);

    // Initial fetch if never fetched or cache expired
    if (!currentStatus.isLive || (Date.now() - currentStatus.lastFetchedAt) > CACHE_TTL_MS) {
      fetchLiveExchangeRates(false);
    }

    return () => {
      subscribers.delete(handleUpdate);
    };
  }, []);

  const refresh = useCallback((force: boolean = true) => {
    return fetchLiveExchangeRates(force);
  }, []);

  return {
    ...status,
    refresh,
    metadata: CURRENCY_METADATA,
    currencies: ALL_CURRENCIES,
  };
}

/**
 * Formats a EUR catalogue price into the target currency using live ExchangeRate-API rates.
 */
export function formatPrice(
  priceEUR: number,
  currency: CurrencyCode,
  customRates?: Record<CurrencyCode, number>
): string {
  const rates = customRates || activeExchangeRates || DEFAULT_EXCHANGE_RATES;
  const rate = rates[currency] ?? DEFAULT_EXCHANGE_RATES[currency] ?? 1.0;
  const converted = Math.round(priceEUR * rate);
  const meta = CURRENCY_METADATA[currency] || CURRENCY_METADATA.EUR;

  switch (currency) {
    case 'EUR':
      return `€${converted.toLocaleString('de-DE')}`;
    case 'USD':
      return `$${converted.toLocaleString('en-US')}`;
    case 'GBP':
      return `£${converted.toLocaleString('en-GB')}`;
    case 'CHF':
      return `CHF ${converted.toLocaleString('de-CH')}`;
    case 'AUD':
      return `A$${converted.toLocaleString('en-AU')}`;
    case 'CAD':
      return `C$${converted.toLocaleString('en-CA')}`;
    case 'JPY':
      return `¥${converted.toLocaleString('ja-JP')}`;
    case 'SGD':
      return `S$${converted.toLocaleString('en-SG')}`;
    default:
      return `${meta.symbol}${converted.toLocaleString()}`;
  }
}

/**
 * Convert an amount from one currency to another using the live ExchangeRate-API rates.
 */
export function convertCurrency(
  amount: number,
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode,
  customRates?: Record<CurrencyCode, number>
): {
  convertedAmount: number;
  formattedResult: string;
  rate: number;
} {
  const rates = customRates || activeExchangeRates || DEFAULT_EXCHANGE_RATES;
  const fromRate = rates[fromCurrency] ?? 1.0;
  const toRate = rates[toCurrency] ?? 1.0;

  // Convert to base EUR first, then to target currency
  const amountEUR = amount / fromRate;
  const converted = amountEUR * toRate;
  const directRate = toRate / fromRate;

  const meta = CURRENCY_METADATA[toCurrency] || CURRENCY_METADATA.EUR;
  let formatted = '';

  if (toCurrency === 'JPY') {
    formatted = `${meta.symbol}${Math.round(converted).toLocaleString('ja-JP')}`;
  } else {
    // Show 2 decimal places if under 1000, otherwise round
    const rounded = Math.round(converted);
    formatted = `${meta.symbol}${rounded.toLocaleString(meta.locale || 'en-US')}`;
  }

  return {
    convertedAmount: converted,
    formattedResult: formatted,
    rate: directRate,
  };
}

/**
 * Returns an institutional disclaimer explaining real-time ExchangeRate-API conversion
 */
export function getCurrencyDisclaimer(currency: CurrencyCode): string {
  const rate = activeExchangeRates[currency] ?? DEFAULT_EXCHANGE_RATES[currency];
  if (currency === 'EUR') {
    return 'Primary transaction currency is Euro (EUR €). Settled securely via segregated European escrow custody or direct asset transfer.';
  }
  const formattedRate = currency === 'JPY' ? rate.toFixed(1) : rate.toFixed(4);
  return `Displayed in ${currency} for client convenience (1 EUR ≈ ${formattedRate} ${currency} via ExchangeRate-API). Primary checkout settlement is conducted in EUR.`;
}
