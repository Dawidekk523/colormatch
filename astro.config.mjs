import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { CONTENT_UPDATED } from './src/lib/page-dates.ts';

// PUBLIC_SITE_URL must be set in the Cloudflare Pages build environment so that
// canonical URLs and the sitemap point at the real domain.
const site = process.env.PUBLIC_SITE_URL ?? 'https://getcolormatch.com';

const LOCALIZED_ALTERNATES = [
  { lang: 'en', path: '/' },
  { lang: 'de', path: '/de/farbtyp-test/' },
  { lang: 'it', path: '/it/test-armocromia/' },
  { lang: 'fr', path: '/fr/test-colorimetrie/' },
  { lang: 'es', path: '/es/test-colorimetria/' },
  { lang: 'pl', path: '/pl/analiza-kolorystyczna-test/' },
  { lang: 'pt', path: '/pt/teste-coloracao-pessoal/' },
  { lang: 'nl', path: '/nl/kleurentest-online/' },
  { lang: 'sv', path: '/sv/farganalys-test/' },
  { lang: 'x-default', path: '/' },
];
const ALTERNATE_PATHS = new Set(LOCALIZED_ALTERNATES.map((entry) => entry.path));
const ALTERNATE_LINKS = LOCALIZED_ALTERNATES.map((entry) => ({
  lang: entry.lang,
  url: new URL(entry.path, site).href,
}));

export default defineConfig({
  site,
  output: 'static',
  // Pages are small and static; fetching the next one while a link is under the
  // cursor makes the site feel instant without loading anything nobody asked for.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    // React's API on Preact: half the JavaScript for the same components.
    preact({ compat: true }),
    // A bought result is private and reachable only with its token, so it has
    // no business in the sitemap.
    // `lastmod` is the same date the page markup gives, kept in page-dates.ts.
    sitemap({
      filter: (page) => !page.includes('/result/'),
      // Each palette page has a share card drawn from that palette, so Google
      // Images is told about it here rather than left to find it in a meta tag.
      // The palette slugs all end in `-color-palette`, and the card is named
      // after what comes before it. The how-to guide ends the same way but is not
      // a palette, so it keeps the brand card its own meta tag names.
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        const palette = pathname.match(/^\/(?!find-my-)(.+)-color-palette\/$/);
        const card = palette ? `/og/${palette[1]}.png` : '/og/default.png';
        return {
          ...item,
          lastmod: CONTENT_UPDATED,
          ...(ALTERNATE_PATHS.has(pathname) ? { links: ALTERNATE_LINKS } : {}),
          img: [{ url: new URL(card, site).href }],
        };
      },
    }),
  ],
  devToolbar: { enabled: false },
});
