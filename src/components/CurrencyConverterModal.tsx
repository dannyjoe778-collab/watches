import React, { useState, useEffect } from 'react';
import { 
  X, 
  RefreshCw, 
  ArrowRightLeft, 
  Check, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles,
  Calculator,
  ExternalLink
} from 'lucide-react';
import { CurrencyCode } from '../types';
import { 
  CURRENCY_METADATA, 
  ALL_CURRENCIES, 
  useExchangeRates, 
  convertCurrency, 
  formatPrice 
} from '../utils/currency';

interface CurrencyConverterModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCurrency: CurrencyCode;
  onSelectCurrency: (currency: CurrencyCode) => void;
  initialAmountEUR?: number;
  productContextName?: string;
}

export const CurrencyConverterModal: React.FC<CurrencyConverterModalProps> = ({
  isOpen,
  onClose,
  activeCurrency,
  onSelectCurrency,
  initialAmountEUR = 25000,
  productContextName
}) => {
  const { 
    rates, 
    isLive, 
    isLoading, 
    lastUpdatedUtc, 
    refresh, 
    error 
  } = useExchangeRates();

  const [inputAmount, setInputAmount] = useState<number>(initialAmountEUR);
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('EUR');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>(activeCurrency === 'EUR' ? 'USD' : activeCurrency);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshNotice, setRefreshNotice] = useState<string | null>(null);

  // Sync initial amount if passed
  useEffect(() => {
    if (initialAmountEUR && initialAmountEUR > 0) {
      setInputAmount(initialAmountEUR);
      setFromCurrency('EUR');
      setToCurrency(activeCurrency === 'EUR' ? 'USD' : activeCurrency);
    }
  }, [initialAmountEUR, activeCurrency, isOpen]);

  if (!isOpen) return null;

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setRefreshNotice(null);
    try {
      await refresh(true);
      setRefreshNotice('Live rates updated via ExchangeRate-API');
      setTimeout(() => setRefreshNotice(null), 3500);
    } catch {
      setRefreshNotice('Using latest cached market rates');
      setTimeout(() => setRefreshNotice(null), 3500);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleSwap = () => {
    const prevFrom = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(prevFrom);
  };

  const conversion = convertCurrency(inputAmount || 0, fromCurrency, toCurrency, rates);

  const presets = [
    ...(initialAmountEUR && productContextName ? [{ label: `This Piece (${formatPrice(initialAmountEUR, 'EUR')})`, amount: initialAmountEUR }] : []),
    { label: '€10,000', amount: 10000 },
    { label: '€25,000', amount: 25000 },
    { label: '€50,000', amount: 50000 },
    { label: '€100,000', amount: 100000 },
    { label: '€250,000', amount: 250000 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity"
        onClick={onClose} 
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-[#FAF8F5] border border-[#EBE7DE] shadow-2xl z-10 my-8 overflow-hidden rounded-xs flex flex-col max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="bg-[#16181A] text-[#FAF8F5] px-5 sm:px-7 py-5 flex items-center justify-between border-b border-[#2A2D32]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#8C6D37]/20 border border-[#8C6D37] flex items-center justify-center text-[#8C6D37]">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-serif font-medium tracking-wide">
                  Real-Time Currency Converter Helper
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-[10px] uppercase font-mono tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ExchangeRate-API Live
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-light mt-0.5">
                Toggle catalogue display currency or calculate real-time foreign exchange valuations
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="text-neutral-400 hover:text-white p-1.5 transition-colors rounded-xs hover:bg-neutral-800"
            aria-label="Close currency helper"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Feed Status Strip */}
        <div className="bg-[#1F2226] text-neutral-300 px-5 sm:px-7 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#2E3238]">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>Live Rates Active</span>
            </div>
            <span className="text-neutral-500 hidden sm:inline">•</span>
            <span className="text-neutral-400 text-[11px] truncate max-w-[280px] sm:max-w-none">
              Source: <strong className="text-neutral-200">ExchangeRate-API</strong> (Updated: {lastUpdatedUtc})
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {refreshNotice && (
              <span className="text-emerald-400 text-[11px] font-medium animate-fade-in flex items-center gap-1">
                <Check className="w-3 h-3" />
                {refreshNotice}
              </span>
            )}
            <button
              onClick={handleRefresh}
              disabled={isRefreshing || isLoading}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px] border border-neutral-700 transition-colors disabled:opacity-50"
              title="Fetch latest real-time rates from ExchangeRate-API"
            >
              <RefreshCw className={`w-3 h-3 text-[#8C6D37] ${isRefreshing || isLoading ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Updating...' : 'Refresh Rates'}</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1">

          {/* Section 1: Store-Wide Currency Toggle Chips */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C6D37] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>1. Select Active Catalogue Currency</span>
              </label>
              <span className="text-[11px] text-neutral-500 font-light">
                Updates all catalogue & cart valuations instantly
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ALL_CURRENCIES.map((code) => {
                const meta = CURRENCY_METADATA[code];
                const isCurrent = activeCurrency === code;
                const rate = rates[code] ?? 1.0;
                const displayRate = code === 'EUR' 
                  ? 'Base (1.000)' 
                  : code === 'JPY' 
                    ? `1€ = ¥${rate.toFixed(1)}` 
                    : `1€ = ${rate.toFixed(3)}`;

                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      onSelectCurrency(code);
                      setToCurrency(code);
                    }}
                    className={`p-3 text-left border rounded-xs transition-all relative flex flex-col justify-between ${
                      isCurrent
                        ? 'border-[#8C6D37] bg-white ring-2 ring-[#8C6D37]/30 shadow-xs'
                        : 'border-[#EBE7DE] bg-white hover:border-[#8C6D37]/50 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg leading-none" role="img" aria-label={meta.name}>
                          {meta.flag}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-neutral-900 block leading-tight">
                            {meta.code}
                          </span>
                          <span className="text-[10px] text-neutral-500 font-mono">
                            {meta.symbol}
                          </span>
                        </div>
                      </div>

                      {isCurrent ? (
                        <span className="w-5 h-5 rounded-full bg-[#8C6D37] text-white flex items-center justify-center text-[10px] font-bold">
                          <Check className="w-3 h-3" />
                        </span>
                      ) : (
                        <span className="text-[9px] uppercase tracking-wider text-neutral-400 group-hover:text-neutral-700">
                          Select
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-[#EBE7DE]/70 flex items-center justify-between text-[10px]">
                      <span className="text-neutral-600 font-light truncate max-w-[80px]">
                        {meta.name}
                      </span>
                      <span className="font-mono font-medium text-[#8C6D37]">
                        {displayRate}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 2: Real-Time Converter Calculator */}
          <div className="bg-white border border-[#EBE7DE] p-5 sm:p-6 rounded-xs space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C6D37] flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>2. Interactive ExchangeRate-API Calculator</span>
              </label>

              {productContextName && (
                <span className="text-[10px] bg-[#FAF8F5] border border-[#EBE7DE] px-2 py-0.5 text-neutral-600 truncate max-w-[200px]">
                  Piece: {productContextName}
                </span>
              )}
            </div>

            {/* Quick Benchmark Presets */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[10px] uppercase font-semibold tracking-wider text-neutral-400 mr-1">
                Presets:
              </span>
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setInputAmount(preset.amount);
                    setFromCurrency('EUR');
                  }}
                  className={`text-[10px] px-2.5 py-1 border transition-colors ${
                    inputAmount === preset.amount && fromCurrency === 'EUR'
                      ? 'bg-[#16181A] text-white border-[#16181A]'
                      : 'bg-[#FAF8F5] text-neutral-700 border-[#EBE7DE] hover:border-[#8C6D37]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* From / To Inputs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center pt-2">
              
              {/* FROM Currency & Amount */}
              <div className="md:col-span-5 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
                  You Convert (Amount & Currency)
                </span>
                <div className="flex rounded-xs border border-[#EBE7DE] bg-[#FAF8F5] focus-within:border-[#8C6D37] overflow-hidden">
                  <input
                    type="number"
                    min="0"
                    step="100"
                    value={inputAmount || ''}
                    onChange={(e) => setInputAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2.5 text-sm font-mono font-semibold text-neutral-900 bg-transparent focus:outline-none"
                    placeholder="Enter amount"
                  />
                  <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value as CurrencyCode)}
                    className="bg-white border-l border-[#EBE7DE] px-3 py-2 text-xs font-semibold text-neutral-900 focus:outline-none cursor-pointer"
                  >
                    {ALL_CURRENCIES.map((code) => (
                      <option key={code} value={code}>
                        {CURRENCY_METADATA[code].flag} {code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* SWAP BUTTON */}
              <div className="md:col-span-1 flex justify-center py-1 md:py-0">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="w-8 h-8 rounded-full border border-[#EBE7DE] bg-white hover:bg-[#FAF8F5] hover:border-[#8C6D37] text-neutral-600 hover:text-[#8C6D37] flex items-center justify-center transition-colors shadow-xs"
                  title="Swap currencies"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* TO Currency */}
              <div className="md:col-span-5 space-y-1.5">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block">
                  Converted Output Currency
                </span>
                <div className="flex rounded-xs border border-[#EBE7DE] bg-[#FAF8F5] focus-within:border-[#8C6D37] overflow-hidden">
                  <div className="w-full px-3 py-2.5 text-sm font-mono font-bold text-[#8C6D37] bg-transparent truncate">
                    {conversion.formattedResult}
                  </div>
                  <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value as CurrencyCode)}
                    className="bg-white border-l border-[#EBE7DE] px-3 py-2 text-xs font-semibold text-neutral-900 focus:outline-none cursor-pointer"
                  >
                    {ALL_CURRENCIES.map((code) => (
                      <option key={code} value={code}>
                        {CURRENCY_METADATA[code].flag} {code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Big Result Box & Rate Formula */}
            <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-4 rounded-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 block font-light">
                  Estimated Valuation at Live Interbank Quote:
                </span>
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#16181A] mt-0.5">
                  {conversion.formattedResult}{' '}
                  <span className="text-xs font-mono font-normal text-neutral-500 uppercase">
                    {toCurrency}
                  </span>
                </div>
              </div>

              <div className="text-left sm:text-right border-t sm:border-t-0 pt-2 sm:pt-0 border-[#EBE7DE]">
                <div className="text-[11px] font-mono text-neutral-700">
                  1 {fromCurrency} ={' '}
                  <strong className="text-[#8C6D37]">
                    {toCurrency === 'JPY' ? conversion.rate.toFixed(2) : conversion.rate.toFixed(4)} {toCurrency}
                  </strong>
                </div>
                <div className="text-[10px] text-neutral-400 font-light mt-0.5">
                  Real-time mid-market quote • ExchangeRate-API
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Live 8-Currency Comparison Matrix */}
          <div className="bg-white border border-[#EBE7DE] p-5 rounded-xs space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-[0.2em] font-semibold text-[#8C6D37]">
                3. Full 8-Currency Benchmark Matrix
              </label>
              <span className="text-[11px] text-neutral-500 font-light">
                Base Amount: {formatPrice(fromCurrency === 'EUR' ? inputAmount : inputAmount / (rates[fromCurrency] || 1), 'EUR')}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#EBE7DE] bg-[#FAF8F5] text-[10px] uppercase tracking-wider text-neutral-600">
                    <th className="py-2.5 px-3">Currency</th>
                    <th className="py-2.5 px-3">Country / Region</th>
                    <th className="py-2.5 px-3 text-right">Live Rate (vs 1€)</th>
                    <th className="py-2.5 px-3 text-right font-bold text-neutral-900">Converted Valuation</th>
                    <th className="py-2.5 px-3 text-center">Store Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBE7DE]/70">
                  {ALL_CURRENCIES.map((code) => {
                    const meta = CURRENCY_METADATA[code];
                    const isStoreCurrent = activeCurrency === code;
                    const baseAmountEUR = fromCurrency === 'EUR' 
                      ? inputAmount 
                      : inputAmount / (rates[fromCurrency] || 1);
                    const conv = convertCurrency(baseAmountEUR, 'EUR', code, rates);
                    const rateVsEur = rates[code] ?? 1.0;

                    return (
                      <tr 
                        key={code}
                        className={`hover:bg-[#FAF8F5]/80 transition-colors ${
                          isStoreCurrent ? 'bg-[#8C6D37]/5 font-medium' : ''
                        }`}
                      >
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <span className="text-base" role="img" aria-label={meta.name}>
                              {meta.flag}
                            </span>
                            <span className="font-bold text-neutral-900">{code}</span>
                            <span className="text-[10px] text-neutral-500 font-mono">({meta.symbol})</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-neutral-600 font-light text-[11px]">
                          {meta.country}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-[11px] text-neutral-600">
                          {code === 'EUR' ? '1.0000 (Base)' : code === 'JPY' ? `¥${rateVsEur.toFixed(1)}` : rateVsEur.toFixed(4)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-neutral-900">
                          {conv.formattedResult}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {isStoreCurrent ? (
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#8C6D37] font-semibold bg-[#8C6D37]/10 px-2 py-0.5 rounded-full">
                              <Check className="w-2.5 h-2.5" />
                              Active Store
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onSelectCurrency(code)}
                              className="text-[10px] text-neutral-600 hover:text-[#8C6D37] hover:underline"
                            >
                              Set Active
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Institutional Escrow Notice */}
          <div className="bg-[#FAF8F5] border border-[#EBE7DE] p-4 rounded-xs flex items-start gap-3 text-xs text-neutral-600 font-light">
            <ShieldCheck className="w-5 h-5 text-[#8C6D37] flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="text-neutral-900 font-medium block">
                European Escrow Settlement Assurance
              </strong>
              <p className="leading-relaxed">
                All acquisitions at AURELIA & CROWN are invoiced and settled through our segregated institutional European custody account at ING Bank N.V. or via USDT, BTC, and USDC. Multi-currency values are rendered for client advisory convenience via real-time ExchangeRate-API feeds with 0% foreign exchange markups.
              </p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-[#FAF8F5] px-5 sm:px-7 py-4 border-t border-[#EBE7DE] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="text-neutral-500 font-light flex items-center gap-2">
            <span>Active Store Currency:</span>
            <span className="font-semibold text-neutral-900 flex items-center gap-1">
              {CURRENCY_METADATA[activeCurrency].flag} {activeCurrency} ({CURRENCY_METADATA[activeCurrency].symbol})
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 bg-[#16181A] hover:bg-[#8C6D37] text-white text-xs uppercase tracking-wider font-medium transition-colors"
            >
              Apply & Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
