import { useEffect, useMemo, useRef, useState } from 'react';
import { track } from '../lib/analytics';
import { cardFontReady } from '../lib/card-font';
import { downloadFreeCard, drawFreeCard, freeCardText, FREE_CARD_SIZE, type FreeCardData } from '../lib/free-card';
import { DEFAULT_LOCALE, getLocalizedWear, getStrings, type Locale } from '../lib/i18n/client';
import { SEASONS, type SeasonId } from '../lib/seasons-data';
import { Icon } from './Icon';

/** How many colors the free result and its card carry. */
const COUNT = 6;

/**
 * A phone-shaped picture of the free result, to keep in a camera roll or send
 * to a friend. The preview is the real canvas at a smaller size.
 */
export function FreeCard({ season, locale = DEFAULT_LOCALE }: { season: SeasonId; locale?: Locale }) {
  const t = getStrings(locale);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const data = SEASONS[season];
  const locSeason = t.seasons[season];
  const card = useMemo<FreeCardData>(
    () => ({
      seasonName: locSeason.name,
      tagline: locSeason.tagline,
      colors: getLocalizedWear(locale, season).slice(0, COUNT),
      accent: data.accent,
      kicker: t.freeCard.canvasKicker,
      footer: t.freeCard.canvasFooter,
    }),
    [data.accent, locSeason.name, locSeason.tagline, locale, season, t.freeCard.canvasFooter, t.freeCard.canvasKicker],
  );

  useEffect(() => {
    let live = true;
    const draw = () => {
      if (live && canvasRef.current) drawFreeCard(canvasRef.current, card);
    };
    // Draw at once, then again in the site font once it has loaded.
    draw();
    void cardFontReady(freeCardText(card)).then(draw);
    return () => {
      live = false;
    };
  }, [card]);

  const download = async () => {
    setBusy(true);
    setProblem(null);
    try {
      await downloadFreeCard(card);
      track('share_card_downloaded', {
        kind: 'free',
        season,
        format: '9:16',
        ...(locale !== 'en' ? { locale } : {}),
      });
    } catch {
      setProblem(t.freeCard.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="free-card">
      <canvas
        ref={canvasRef}
        className="free-card__preview"
        width={FREE_CARD_SIZE.width}
        height={FREE_CARD_SIZE.height}
        role="img"
        aria-label={t.freeCard.previewAria(locSeason.name)}
      />
      <div className="stack">
        <h3>{t.freeCard.heading(COUNT)}</h3>
        <p>{t.freeCard.description}</p>
        <button type="button" className="btn btn--secondary" onClick={() => void download()} disabled={busy}>
          <Icon name="download" size={20} />
          {busy ? t.freeCard.making : t.freeCard.downloadPng}
        </button>
        <p className="note" aria-live="polite">
          {problem ?? t.freeCard.note}
        </p>
      </div>
    </section>
  );
}
