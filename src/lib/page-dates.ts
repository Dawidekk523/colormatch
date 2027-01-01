/**
 * The dates search engines are told, in one place, so the sitemap's `lastmod`
 * and the page markup always agree.
 */

/** When the site's content last changed. Move it when the copy or the palettes
    change, not on every deploy: a date that shifts by itself gets ignored. */
export const CONTENT_UPDATED = '2027-01-01';

/** The guides and palettes that went up together. */
const FIRST_PUBLISHED = '2026-09-16';

/** Written guides that went up on another day. */
const PUBLISHED: Record<string, string> = {
  '/color-analysis-quiz/': '2026-09-15',
  '/color-seasons/': '2026-09-15',
  '/find-my-color-palette/': '2026-09-15',
  '/seasonal-color-analysis/': '2026-10-07',
  '/soft-summer-vs-soft-autumn/': '2026-10-22',
  '/cool-winter-vs-deep-winter/': '2026-12-15',
  '/deep-winter-vs-deep-autumn/': '2026-12-15',
  '/warm-autumn-vs-deep-autumn/': '2026-12-15',
  '/de/farbtyp-test/': '2027-01-01',
  '/de/farbberatung-online/': '2027-01-01',
  '/pt/teste-coloracao-pessoal/': '2027-01-01',
  '/nl/kleurentest-online/': '2027-01-01',
  '/sv/farganalys-test/': '2027-01-01',
};

export const publishedOn = (path: string): string => PUBLISHED[path] ?? FIRST_PUBLISHED;
