import { SEASONS, type Swatch } from './seasons-data';
import { getSubtype, subtypePalette, type Subtype } from './subtypes';

/**
 * Two subtypes set against each other, built from the same source as their own
 * pages so a comparison cannot drift from what those pages publish: the shared
 * and differing lists are set arithmetic on the two wear palettes.
 */
export interface Pair {
  a: Subtype;
  b: Subtype;
  aPalette: { wear: Swatch[]; neutrals: Swatch[]; avoid: Swatch[] };
  bPalette: { wear: Swatch[]; neutrals: Swatch[]; avoid: Swatch[] };
  shared: Swatch[];
  aOnly: Swatch[];
  bOnly: Swatch[];
  /** The hex code of a named shade, upper case; throws so a renamed shade fails the build. */
  shade: (name: string, list?: Swatch[]) => string;
  /** Lower-case names joined with commas, for running text. */
  names: (list: Swatch[]) => string;
}

const key = (hex: string) => hex.toLowerCase();
const inList = (list: Swatch[], hex: string) => list.some((swatch) => key(swatch.hex) === key(hex));

export function pair(aId: string, bId: string): Pair {
  const a = getSubtype(aId);
  const b = getSubtype(bId);
  if (!a || !b) throw new Error(`Unknown subtype in ${aId} vs ${bId}`);
  const aPalette = subtypePalette(a);
  const bPalette = subtypePalette(b);
  const all = [...aPalette.wear, ...bPalette.wear, ...aPalette.neutrals, ...bPalette.neutrals, ...aPalette.avoid, ...bPalette.avoid];
  return {
    a,
    b,
    aPalette,
    bPalette,
    shared: aPalette.wear.filter((swatch) => inList(bPalette.wear, swatch.hex)),
    aOnly: aPalette.wear.filter((swatch) => !inList(bPalette.wear, swatch.hex)),
    bOnly: bPalette.wear.filter((swatch) => !inList(aPalette.wear, swatch.hex)),
    shade: (name, list = all) => {
      const found = list.find((swatch) => swatch.name.toLowerCase() === name.toLowerCase());
      if (!found) throw new Error(`No ${name} in ${aId} / ${bId}`);
      return found.hex.toUpperCase();
    },
    names: (list) => list.map((swatch) => swatch.name.toLowerCase()).join(', '),
  };
}

export const capitalise = (text: string) => text.replace(/^./, (first) => first.toUpperCase());

export const seasonName = (subtype: Subtype) => SEASONS[subtype.parent].name;
