import type { IconName } from './icons';

/**
 * What the full report adds to the free result, in the order the paywall lists
 * it: the lookbook first, because it is the one thing nobody can work out for
 * themselves, then the rest of the palette and the reading behind it.
 */
export const REPORT_EXTRAS: { title: string; detail: string; icon: IconName }[] = [
  {
    icon: 'picture',
    title: 'An AI lookbook of you',
    detail: 'Four pictures of you wearing your own colors, made from one photo you choose.',
  },
  {
    icon: 'subtype',
    title: 'Your subtype of the twelve',
    detail: 'Which kind of your season you are, with its own ten shades.',
  },
  {
    icon: 'colors',
    title: 'Your whole palette',
    detail: 'Four more colors, four neutrals and five to be careful with — all named, coded and measured.',
  },
  {
    icon: 'wardrobe',
    title: 'A shopping guide',
    detail: 'Metals, whites, denim, lipstick, prints and hair color, decided for you.',
  },
  {
    icon: 'measurements',
    title: 'Your three measurements',
    detail: 'How warm, how light, how clear — each scored, with all four seasons ranked.',
  },
  {
    icon: 'download',
    title: 'An HD palette card',
    detail: 'Every color on one picture, tall or wide, and a printable page.',
  },
];
