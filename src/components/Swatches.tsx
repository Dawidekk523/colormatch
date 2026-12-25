import { useState } from 'react';
import { contrastRatio, hexToRgb } from '../lib/color';
import { DEFAULT_LOCALE, getStrings, type Locale } from '../lib/i18n/client';
import type { Swatch } from '../lib/seasons-data';

interface Props {
  title: string;
  description?: string;
  swatches: Swatch[];
  /** Colors to steer away from are marked in words, never by color alone. */
  tone?: 'wear' | 'avoid';
  locale?: Locale;
}

/**
 * The color itself is decoration; the name and the hex code below it carry the
 * meaning, so nothing depends on being able to tell two swatches apart.
 */
export function Swatches({ title, description, swatches, tone = 'wear', locale = DEFAULT_LOCALE }: Props) {
  const t = getStrings(locale).swatches;
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      window.setTimeout(() => setCopied((current) => (current === hex ? null : current)), 1500);
    } catch {
      // No clipboard (an old browser or a denied permission): the code stays readable.
    }
  };
  return (
    <section className="swatch-block">
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      <ul className="swatch-grid">
        {swatches.map((swatch) => {
          const light = contrastRatio(hexToRgb(swatch.hex), hexToRgb('#ffffff')) < 1.6;
          return (
            <li key={`${swatch.name}-${swatch.hex}`} className="swatch">
              <span
                className={light ? 'swatch__chip swatch__chip--outlined' : 'swatch__chip'}
                style={{ background: swatch.hex }}
                aria-hidden="true"
              />
              <span className="swatch__name">{swatch.name}</span>
              <button
                type="button"
                className="swatch__hex"
                onClick={() => void copy(swatch.hex.toUpperCase())}
                aria-label={t.copyAria(swatch.hex.toUpperCase())}
              >
                {copied === swatch.hex.toUpperCase() ? t.copied : swatch.hex.toUpperCase()}
              </button>
              <span className="visually-hidden">
                {tone === 'wear' ? t.wearSr : t.avoidSr}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
