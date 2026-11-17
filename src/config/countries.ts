// Per-country rules. Currency, ID formats and bank formats vary by country.
// Confirm the tax and ID patterns with the backend team before relying on them.
export type CountryCode = 'EG' | 'SA';

export interface CountryConfig {
  code: CountryCode;
  currency: 'EGP' | 'SAR';
  dialCode: string;
  timeZone: string;
  weekStartsOn: 0 | 1 | 6; // 6 = Saturday
  nationalId: { pattern: RegExp };
  bank: { type: 'iban'; ibanLength: number };
  tax: { label: string; pattern: RegExp };
}

export const countries: Record<CountryCode, CountryConfig> = {
  EG: {
    code: 'EG',
    currency: 'EGP',
    dialCode: '+20',
    timeZone: 'Africa/Cairo',
    weekStartsOn: 6,
    nationalId: { pattern: /^\d{14}$/ },
    bank: { type: 'iban', ibanLength: 29 },
    tax: { label: 'Tax ID', pattern: /^\d{9}$/ },
  },
  SA: {
    code: 'SA',
    currency: 'SAR',
    dialCode: '+966',
    timeZone: 'Asia/Riyadh',
    weekStartsOn: 6,
    nationalId: { pattern: /^[12]\d{9}$/ },
    bank: { type: 'iban', ibanLength: 24 },
    tax: { label: 'VAT', pattern: /^3\d{13}3$/ },
  },
};

export const defaultCountry: CountryCode = 'EG';
