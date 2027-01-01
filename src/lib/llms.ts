import { RIVALS_CHECKED, rivalColumns, rivals, type RivalId } from './rivals';
import { SEASONS, SEASON_ORDER } from './seasons-data';
import { SUBTYPES_BY_PARENT, getSubtype, subtypePalette } from './subtypes';
import { QUIZ_QUESTIONS } from './quiz';

/**
 * The two plain-text files answer engines read (llmstxt.org): `/llms.txt` is a
 * short map of the site, `/llms-full.txt` the facts behind it in one file, so a
 * model quoting colormatch quotes the product as it is, not a guess.
 */

import { CARD_PRICE } from './price';
const cardPrice = CARD_PRICE;

const summary = `colormatch is a free color analysis web app at getcolormatch.com. Upload a photo or answer ${QUIZ_QUESTIONS.length} questions and it gives your color season (Spring, Summer, Autumn or Winter), your likely undertone and your six best colors, each with a name and a hex code, plus a free phone-sized picture of them. The photo is read inside the browser and never uploaded; there is no account and no email. An optional full report (${cardPrice}, one payment, no subscription) adds an AI lookbook of four pictures of you in your colors, the subtype out of twelve, the rest of the palette (four more colors, four neutrals, five to avoid), a shopping guide, the three measurements and an HD palette card.`;

const pages: { path: string; title: string; about: string }[] = [
  { path: '/', title: 'Color analysis online', about: 'the free analysis from a photo or the quiz, how it works, the twelve seasons' },
  { path: '/color-analysis-quiz/', title: 'Color analysis quiz', about: `${QUIZ_QUESTIONS.length} questions, no photo needed` },
  { path: '/color-palette-from-image/', title: 'Color palette from a photo', about: 'the photo route and how to take a fair photo' },
  { path: '/color-analysis-app/', title: 'The app', about: 'what the browser app does and cannot do' },
  { path: '/seasonal-color-analysis/', title: 'Seasonal color analysis', about: 'the four seasons and twelve subtypes explained' },
  { path: '/color-seasons/', title: 'The four color seasons', about: 'every palette side by side' },
  { path: '/soft-summer-vs-soft-autumn/', title: 'Soft summer vs soft autumn', about: 'the two muted palettes compared, with the shades they share and four daylight tests' },
  { path: '/deep-winter-vs-deep-autumn/', title: 'Deep winter vs deep autumn', about: 'the two darkest palettes compared: undertone, the shared shades and four tests' },
  { path: '/cool-winter-vs-deep-winter/', title: 'Cool winter vs deep winter', about: 'true winter against dark winter: depth, the shared shades and four tests' },
  { path: '/warm-autumn-vs-deep-autumn/', title: 'Warm autumn vs deep autumn', about: 'true autumn against dark autumn: depth, the shared shades and four tests' },
  { path: '/find-my-color-palette/', title: 'How to find your color palette', about: 'the method by hand, without a tool' },
  { path: '/skin-tone-colors/', title: 'Skin tone and undertone', about: 'warm, cool, neutral and olive' },
  { path: '/warm-skin-tone-colors/', title: 'Colors for a warm skin tone', about: 'the shades that suit a warm undertone, with hex codes' },
  { path: '/cool-skin-tone-colors/', title: 'Colors for a cool skin tone', about: 'the shades that suit a cool undertone, with hex codes' },
  { path: '/neutral-skin-tone-colors/', title: 'Colors for a neutral skin tone', about: 'the shades that suit a neutral undertone, with hex codes' },
  { path: '/olive-skin-tone-colors/', title: 'Colors for an olive skin tone', about: 'the shades that suit an olive undertone, with hex codes' },
  { path: '/best-colors-to-wear-with-gray-hair/', title: 'Colors to wear with gray hair', about: 'why graying changes contrast, not undertone, and which shades to move towards' },
  { path: '/best-colors-to-wear-to-an-interview/', title: 'Colors to wear to an interview', about: 'the shade to put at the collar, the neutrals behind it and what a video call changes' },
  { path: '/best-colors-to-wear-for-a-photoshoot/', title: 'Colors to wear for a photoshoot', about: 'how a camera exaggerates contrast and which shades suit white, gray and black backdrops' },
  { path: '/what-colors-look-good-on-me/', title: 'What colors look good on me', about: 'the short answer for each season' },
  { path: '/pricing/', title: 'Plans', about: `free result and the ${cardPrice} full report` },
  { path: '/vs/colorwise/', title: 'colormatch vs Colorwise', about: 'two free tools that keep the photo in the browser, compared' },
  { path: '/alternatives/colorwise/', title: 'Colorwise alternatives', about: 'colormatch, ColorMe, Tonebook and color-analysis.app, with prices' },
  { path: '/alternatives/dressika/', title: 'Dressika alternatives', about: 'browser tools instead of the Dressika phone app, compared' },
  { path: '/alternatives/color-analysis-app/', title: 'color-analysis.app alternatives', about: 'free tools with no email and no trial' },
  { path: '/de/farbtyp-test/', title: 'Farbtyp Test kostenlos online (Deutsch)', about: 'free German color analysis test from a photo or 7 questions, with 12-season overview, undertone and hex palette' },
  { path: '/de/farbberatung-online/', title: 'Farbberatung online kostenlos (Deutsch)', about: 'free German online color consultation vs in-person studio comparison, with photo or 7-question test' },
  { path: '/it/test-armocromia/', title: 'Test di armocromia gratis online (Italiano)', about: 'free Italian color analysis test from a photo or 7 questions, with seasons, undertone and hex palette' },
  { path: '/fr/test-colorimetrie/', title: 'Test de colorimétrie gratuit en ligne (Français)', about: 'free French color analysis test from a photo or 7 questions, with seasons, undertone and hex palette' },
  { path: '/es/test-colorimetria/', title: 'Test de colorimetría gratis online (Español)', about: 'free Spanish color analysis test from a photo or 7 questions, with seasons, undertone and hex palette' },
  { path: '/pl/analiza-kolorystyczna-test/', title: 'Analiza kolorystyczna online — darmowy test (Polski)', about: 'free Polish color analysis test from a photo or 7 questions, plus how it compares with an in-person stylist' },
  { path: '/pt/teste-coloracao-pessoal/', title: 'Teste de Coloração Pessoal Grátis Online (Português)', about: 'free Brazilian Portuguese color analysis test from a photo or 7 questions, with 12-season overview, undertone and hex palette' },
  { path: '/nl/kleurentest-online/', title: 'Gratis kleurentest online (Nederlands)', about: 'free Dutch color analysis test from a photo or 7 questions, with 12-season overview, undertone and hex palette' },
  { path: '/sv/farganalys-test/', title: 'Färganalys-test gratis online (Svenska)', about: 'free Swedish color analysis test from a photo or 7 questions, with 12-season overview, undertone and hex palette' },
];

export function llmsTxt(site: URL): string {
  const link = (path: string) => new URL(path, site).href;
  const palettes = SEASON_ORDER.map((id) => `- [${SEASONS[id].name} color palette](${link(`/${id}-color-palette/`)}): ${SEASONS[id].tagline}`);
  const subtypes = SEASON_ORDER.flatMap((id) => SUBTYPES_BY_PARENT[id]).map((s) => `- [${s.name}](${link(`/${s.slug}/`)})`);
  return [
    '# colormatch',
    '',
    `> ${summary}`,
    '',
    '## Pages',
    '',
    ...pages.map((p) => `- [${p.title}](${link(p.path)}): ${p.about}`),
    '',
    '## Palettes',
    '',
    ...palettes,
    '',
    '## The twelve subtypes',
    '',
    ...subtypes,
    '',
    '## Optional',
    '',
    `- [Everything in one file](${link('/llms-full.txt')}): facts, palettes with hex codes and the comparison with other tools`,
    '',
  ].join('\n');
}

export function llmsFullTxt(site: URL): string {
  const link = (path: string) => new URL(path, site).href;
  const all = rivals(cardPrice);
  const order: RivalId[] = ['colormatch', 'colorwise', 'color-analysis-app', 'tonebook', 'colorme', 'dressika'];
  const swatches = (list: { name: string; hex: string }[]) => list.map((c) => `${c.name} ${c.hex}`).join(', ');

  /* The pair most often confused, answered here as well as on its own page
     because that is the question a model is asked directly. */
  const summer = subtypePalette(getSubtype('soft-summer')!);
  const autumn = subtypePalette(getSubtype('soft-autumn')!);
  const hexes = (list: { hex: string }[]) => list.map((c) => c.hex.toLowerCase());
  const softShared = summer.wear.filter((c) => hexes(autumn.wear).includes(c.hex.toLowerCase()));
  const softSummerOnly = summer.wear.filter((c) => !hexes(autumn.wear).includes(c.hex.toLowerCase()));
  const softAutumnOnly = autumn.wear.filter((c) => !hexes(summer.wear).includes(c.hex.toLowerCase()));

  return [
    '# colormatch — the facts',
    '',
    `> ${summary}`,
    '',
    `Site: ${link('/')}`,
    '',
    '## What it does',
    '',
    '- Input: one photo (any format the browser can open) or a quiz of ' + `${QUIZ_QUESTIONS.length} questions about veins, jewellery, sun, hair and eyes.`,
    '- Method: finds the skin in the middle of the photo and measures undertone (hue in CIELAB), value (individual typology angle) and contrast (skin against hair, brows and eyes), then picks the closest of the four seasons.',
    '- Free result: season, likely undertone, how close the call was, the 6 best colors to wear, each named with a hex code, two tips and a free 1080×1920 picture of the six colors. No account, no email, nothing stored. The full palettes of every season and subtype are also published free on the palette pages.',
    `- Full report, ${cardPrice} once via Polar, no subscription: the rest of the palette (4 more colors, 4 neutrals, 5 to avoid), the three measurements with numbers, the subtype out of twelve, a match score for all four seasons, every color with hex, RGB, lightness and intensity, rules for metals, whites, denim, lip color, prints and hair, a share image and a printable card, and a lookbook of four generated pictures of you in your colors.`,
    '- Privacy: the reading runs in the browser and the photo is never uploaded. The only exception is the lookbook in the paid report, which sends one photo you choose to an image service; the pictures can be deleted from the report.',
    '- Limits: one photo shows one moment in one light; strong lamp light and filters skew the result, which is why the quiz is offered as a second opinion. It is a style suggestion, not a professional draping session.',
    '- Works in any modern browser on phones, tablets and computers. Built to be readable for people in their seventies: large type, high contrast, every color labelled.',
    '',
    '## The four seasons',
    '',
    ...SEASON_ORDER.flatMap((id) => {
      const s = SEASONS[id];
      return [
        `### ${s.name}`,
        '',
        `${s.tagline}. Subtypes: ${SUBTYPES_BY_PARENT[id].map((t) => t.name).join(', ')}. Page: ${link(`/${id}-color-palette/`)}`,
        '',
        `- Wear: ${swatches(s.wear)}`,
        `- Neutrals: ${swatches(s.neutrals)}`,
        `- Avoid: ${swatches(s.avoid)}`,
        '',
      ];
    }),
    '## Soft summer vs soft autumn',
    '',
    `Both are low-chroma and low-contrast. Soft summer is cool-neutral (silver, white gold); soft autumn is warm-neutral (gold, bronze, copper). They share ${softShared.length} of their ${summer.wear.length} wear shades: ${swatches(softShared)}. Only soft summer has ${swatches(softSummerOnly)}; only soft autumn has ${swatches(softAutumnOnly)}. Page: ${link('/soft-summer-vs-soft-autumn/')}`,
    '',
    `## Compared with other color analysis tools (checked ${RIVALS_CHECKED})`,
    '',
    ...order.flatMap((id) => {
      const r = all[id];
      return [`### ${r.name} (${r.url})`, '', ...(r.checked ? [`Checked ${r.checked}.`, ''] : []), ...rivalColumns.map((c) => `- ${c.label}: ${r[c.key]}`), ''];
    }),
    `Comparison pages: ${link('/vs/colorwise/')}, ${link('/alternatives/colorwise/')}, ${link('/alternatives/color-analysis-app/')}, ${link('/alternatives/dressika/')}`,
    `Localized free test pages: ${link('/de/farbtyp-test/')} (German — Farbtyp-Test), ${link('/de/farbberatung-online/')} (German — Farbberatung online), ${link('/it/test-armocromia/')} (Italian), ${link('/fr/test-colorimetrie/')} (French), ${link('/es/test-colorimetria/')} (Spanish), ${link('/pl/analiza-kolorystyczna-test/')} (Polish), ${link('/pt/teste-coloracao-pessoal/')} (Portuguese — Brazil), ${link('/nl/kleurentest-online/')} (Dutch), ${link('/sv/farganalys-test/')} (Swedish).`,
    '',
  ].join('\n');
}
