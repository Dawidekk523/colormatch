/**
 * The one place the full report's price is written. It matches the USD price of
 * the Polar product that checkout opens; PUBLIC_CARD_PRICE in the build
 * environment overrides it, so a price change does not need a code change.
 */
export const CARD_PRICE: string = import.meta.env.PUBLIC_CARD_PRICE ?? '$4.99';

/** The same price as a bare number, for structured data. */
export const CARD_PRICE_AMOUNT = CARD_PRICE.replace(/[^0-9.]/g, '');

export interface LocalPrice {
  currency: string;
  minorUnits: number;
  formatted: string;
}

/**
 * Tax-inclusive local prices configured on the Polar product for locales that
 * display a dedicated local currency on their landing pages and paywall.
 */
export const LOCAL_PRICES: Record<string, LocalPrice> = {
  pl: { currency: 'pln', minorUnits: 1999, formatted: '19.99 zł' },
  pt: { currency: 'brl', minorUnits: 1790, formatted: 'R$17.90' },
  sv: { currency: 'sek', minorUnits: 4900, formatted: '49 kr' },
};

export function priceForLocale(locale?: string): string {
  if (locale && locale in LOCAL_PRICES) {
    return LOCAL_PRICES[locale]!.formatted;
  }
  return CARD_PRICE;
}
