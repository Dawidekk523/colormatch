import { SEASONS, type SeasonId, type Swatch } from '../seasons-data';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { pl } from './pl';
import type { Locale, LocaleMeta, LocaleStrings } from './types';

export type { Locale, LocaleMeta, LocaleStrings, LocalizedSeason } from './types';

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_ORDER: Locale[] = ['en', 'it', 'fr', 'es', 'pl'];

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { locale: 'en', path: '/', ogLocale: 'en_GB', nativeName: 'English' },
  it: { locale: 'it', path: '/it/test-armocromia/', ogLocale: 'it_IT', nativeName: 'Italiano' },
  fr: { locale: 'fr', path: '/fr/test-colorimetrie/', ogLocale: 'fr_FR', nativeName: 'Français' },
  es: { locale: 'es', path: '/es/test-colorimetria/', ogLocale: 'es_ES', nativeName: 'Español' },
  pl: { locale: 'pl', path: '/pl/analiza-kolorystyczna-test/', ogLocale: 'pl_PL', nativeName: 'Polski' },
};

export const HREFLANG_LINKS: { lang: string; path: string }[] = [
  ...LOCALE_ORDER.map((locale) => ({ lang: locale, path: LOCALE_META[locale].path })),
  { lang: 'x-default', path: LOCALE_META.en.path },
];

const STRINGS: Record<Locale, LocaleStrings> = { en, it, fr, es, pl };

export function getStrings(locale: Locale = DEFAULT_LOCALE): LocaleStrings {
  return STRINGS[locale] ?? STRINGS.en;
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
