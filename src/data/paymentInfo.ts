// Aurelia & Crown Official Payment Methods Configuration
// Accepted: Bank Transfer (SEPA / SWIFT Wire), USDT, BTC, and USDC

export interface CryptoNetworkOption {
  network: string;
  networkCode: string;
  address: string;
  memoOrTag?: string;
  confirmations: string;
  recommended?: boolean;
}

export interface CryptoPaymentOption {
  id: 'usdt' | 'btc' | 'usdc';
  symbol: string;
  name: string;
  type: string;
  color: string;
  networks: CryptoNetworkOption[];
  notes: string;
}

export const ACCEPTED_PAYMENT_METHODS = {
  bankTransfer: {
    name: 'Direct Bank Transfer',
    sublabel: 'SEPA Instant & SWIFT Escrow',
    accountName: 'AURELIA & CROWN B.V.',
    bankName: 'ING Bank N.V. (Amsterdam, Netherlands)',
    iban: 'NL82 INGB 0001 2345 67',
    swiftBic: 'INGBNL2A',
    currency: 'EUR / USD / GBP / CHF',
    settlementTime: 'Same-day SEPA / 24-48h Global SWIFT',
    description: 'Direct wire transfer to our segregated European custody account. Ideal for high-value horology transactions with zero surcharge.'
  },
  crypto: {
    title: 'Digital Asset Escrow',
    supportedCurrencies: ['USDT', 'BTC', 'USDC'],
    currencies: [
      {
        id: 'usdt',
        symbol: 'USDT',
        name: 'Tether USD',
        type: 'Stablecoin (1:1 USD)',
        color: '#26A17B',
        networks: [
          {
            network: 'Tron (TRC-20)',
            networkCode: 'TRC20',
            address: 'TYg7Wb7N9uWb8P4D9rT8V8Y1ZqX5sK3mLa',
            confirmations: '1 Confirmation (~1 min)',
            recommended: true
          },
          {
            network: 'Ethereum (ERC-20)',
            networkCode: 'ERC20',
            address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
            confirmations: '12 Confirmations (~3 mins)'
          }
        ],
        notes: 'Guaranteed 1:1 USD valuation. Zero volatility risk. Instant automated transaction hash matching.'
      },
      {
        id: 'btc',
        symbol: 'BTC',
        name: 'Bitcoin',
        type: 'Native Digital Gold',
        color: '#F7931A',
        networks: [
          {
            network: 'Bitcoin Mainnet (Native SegWit)',
            networkCode: 'BTC',
            address: 'bc1q9d8c4n7z5v2x3m0w9k6p1r8t4y7e2a9b3c4d5',
            confirmations: '1 Confirmation (~10-20 mins)',
            recommended: true
          }
        ],
        notes: 'Real-time spot rate locked at order placement for 60 minutes. Escrow protection verified by blockchain.'
      },
      {
        id: 'usdc',
        symbol: 'USDC',
        name: 'USD Coin',
        type: 'Fully Regulated Digital Dollar',
        color: '#2775CA',
        networks: [
          {
            network: 'Ethereum (ERC-20)',
            networkCode: 'ERC20',
            address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
            confirmations: '12 Confirmations (~3 mins)',
            recommended: true
          },
          {
            network: 'Solana (SPL)',
            networkCode: 'SOL',
            address: '7XwN5mB9vK1yP3zQ8rT4V8Y1ZqX5sK3mLa9B2c4D5e6F',
            confirmations: 'Instant (~5 secs)'
          },
          {
            network: 'Polygon (PoS)',
            networkCode: 'POL',
            address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
            confirmations: '64 Confirmations (~1 min)'
          }
        ],
        notes: 'Audited 1:1 USD backing. Ideal for European and international luxury buyers seeking institutional-grade settlement.'
      }
    ] as CryptoPaymentOption[]
  }
};
