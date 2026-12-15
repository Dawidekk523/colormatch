/**
 * The one place the full report's price is written. It matches the USD price of
 * the Polar product that checkout opens; PUBLIC_CARD_PRICE in the build
 * environment overrides it, so a price change does not need a code change.
 */
export const CARD_PRICE: string = import.meta.env.PUBLIC_CARD_PRICE ?? '$4.99';

/** The same price as a bare number, for structured data. */
export const CARD_PRICE_AMOUNT = CARD_PRICE.replace(/[^0-9.]/g, '');
