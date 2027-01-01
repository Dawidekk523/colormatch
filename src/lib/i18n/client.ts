import { SEASONS, type SeasonId, type Swatch } from '../seasons-data';
import { en } from './en';
import type { Locale, LocaleMeta, LocaleStrings } from './types';

/**
 * What the islands import. Only English is built in; a localized page's island
 * registers its own language before it renders (see components/localized-test),
 * so no visitor downloads the other four. Astro pages import `./index`, which
 * registers them all at build time.
 */
export type { Locale, LocaleMeta, LocaleStrings, LocalizedSeason } from './types';

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_ORDER: Locale[] = ['en', 'de', 'it', 'fr', 'es', 'pl', 'pt', 'nl', 'sv'];

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { locale: 'en', path: '/', ogLocale: 'en_GB', nativeName: 'English' },
  de: { locale: 'de', path: '/de/farbtyp-test/', ogLocale: 'de_DE', nativeName: 'Deutsch' },
  it: { locale: 'it', path: '/it/test-armocromia/', ogLocale: 'it_IT', nativeName: 'Italiano' },
  fr: { locale: 'fr', path: '/fr/test-colorimetrie/', ogLocale: 'fr_FR', nativeName: 'Français' },
  es: { locale: 'es', path: '/es/test-colorimetria/', ogLocale: 'es_ES', nativeName: 'Español' },
  pl: { locale: 'pl', path: '/pl/analiza-kolorystyczna-test/', ogLocale: 'pl_PL', nativeName: 'Polski' },
  pt: { locale: 'pt', path: '/pt/teste-coloracao-pessoal/', ogLocale: 'pt_BR', nativeName: 'Português' },
  nl: { locale: 'nl', path: '/nl/kleurentest-online/', ogLocale: 'nl_NL', nativeName: 'Nederlands' },
  sv: { locale: 'sv', path: '/sv/farganalys-test/', ogLocale: 'sv_SE', nativeName: 'Svenska' },
};

export const HREFLANG_LINKS: { lang: string; path: string }[] = [
  ...LOCALE_ORDER.map((locale) => ({ lang: locale, path: LOCALE_META[locale].path })),
  { lang: 'x-default', path: LOCALE_META.en.path },
];

const strings: Partial<Record<Locale, LocaleStrings>> = { en };

export function registerStrings(locale: Locale, copy: LocaleStrings): void {
  strings[locale] = copy;
}

export function getStrings(locale: Locale = DEFAULT_LOCALE): LocaleStrings {
  return strings[locale] ?? en;
}

export function getLocalizedWear(locale: Locale, seasonId: SeasonId): Swatch[] {
  const base = SEASONS[seasonId].wear;
  if (locale === 'en') return base;
  const names = getStrings(locale).seasons[seasonId].wearNames;
  return base.map((swatch, index) => ({
    hex: swatch.hex,
    name: names[index] ?? swatch.name,
  }));
}
