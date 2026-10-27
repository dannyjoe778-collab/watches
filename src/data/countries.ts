export interface CountryOption {
  code: string;
  name: string;
  isEU: boolean;
}

export const EU_COUNTRIES: CountryOption[] = [
  { code: 'AT', name: 'Austria', isEU: true },
  { code: 'BE', name: 'Belgium', isEU: true },
  { code: 'BG', name: 'Bulgaria', isEU: true },
  { code: 'HR', name: 'Croatia', isEU: true },
  { code: 'CY', name: 'Cyprus', isEU: true },
  { code: 'CZ', name: 'Czech Republic', isEU: true },
  { code: 'DK', name: 'Denmark', isEU: true },
  { code: 'EE', name: 'Estonia', isEU: true },
  { code: 'FI', name: 'Finland', isEU: true },
  { code: 'FR', name: 'France', isEU: true },
  { code: 'DE', name: 'Germany', isEU: true },
  { code: 'GR', name: 'Greece', isEU: true },
  { code: 'HU', name: 'Hungary', isEU: true },
  { code: 'IE', name: 'Ireland', isEU: true },
  { code: 'IT', name: 'Italy', isEU: true },
  { code: 'LV', name: 'Latvia', isEU: true },
  { code: 'LT', name: 'Lithuania', isEU: true },
  { code: 'LU', name: 'Luxembourg', isEU: true },
  { code: 'MT', name: 'Malta', isEU: true },
  { code: 'NL', name: 'Netherlands', isEU: true }, // Maison Headquarters
  { code: 'PL', name: 'Poland', isEU: true },
  { code: 'PT', name: 'Portugal', isEU: true },
  { code: 'RO', name: 'Romania', isEU: true },
  { code: 'SK', name: 'Slovakia', isEU: true },
  { code: 'SI', name: 'Slovenia', isEU: true },
  { code: 'ES', name: 'Spain', isEU: true },
  { code: 'SE', name: 'Sweden', isEU: true }
];

export const OTHER_COUNTRIES: CountryOption[] = [
  { code: 'MC', name: 'Monaco', isEU: false },
  { code: 'CH', name: 'Switzerland', isEU: false },
  { code: 'GB', name: 'United Kingdom', isEU: false },
  { code: 'NO', name: 'Norway', isEU: false },
  { code: 'LI', name: 'Liechtenstein', isEU: false },
  { code: 'IS', name: 'Iceland', isEU: false },
  { code: 'US', name: 'United States', isEU: false },
  { code: 'AE', name: 'United Arab Emirates', isEU: false },
  { code: 'SG', name: 'Singapore', isEU: false },
  { code: 'JP', name: 'Japan', isEU: false },
  { code: 'CA', name: 'Canada', isEU: false },
  { code: 'AU', name: 'Australia', isEU: false },
  { code: 'INT', name: 'Other International Destination', isEU: false }
];

export const ALL_COUNTRIES: CountryOption[] = [...EU_COUNTRIES, ...OTHER_COUNTRIES];
