import { useEffect, useMemo, useRef, useState } from 'react';
import { track } from '../lib/analytics';
import { cardFontReady } from '../lib/card-font';
import { downloadFreeCard, drawFreeCard, FREE_CARD_SIZE, type FreeCardData } from '../lib/free-card';
import { SEASONS, type SeasonId } from '../lib/seasons-data';
import { Icon } from './Icon';

/** How many colors the free result and its card carry. */
const COUNT = 6;

/**
 * A phone-shaped picture of the free result, to keep in a camera roll or send
 * to a friend. The preview is the real canvas at a smaller size.
 */
export function FreeCard({ season }: { season: SeasonId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const data = SEASONS[season];
  const card = useMemo<FreeCardData>(
    () => ({ seasonName: data.name, tagline: data.tagline, colors: data.wear.slice(0, COUNT), accent: data.accent }),
    [data],
  );

  useEffect(() => {
    let live = true;
    const draw = () => {
      if (live && canvasRef.current) drawFreeCard(canvasRef.current, card);
    };
    // Draw at once, then again in the site font once it has loaded.
    draw();
    void cardFontReady().then(draw);
    return () => {
      live = false;
    };
  }, [card]);

  const download = async () => {
    setBusy(true);
    setProblem(null);
    try {
      await downloadFreeCard(card);
      track('share_card_downloaded', { kind: 'free', season, format: '9:16' });
    } catch {
      setProblem('The picture could not be saved just now. Please try again.');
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
        aria-label={`Preview of your ${data.name} color picture`}
      />
      <div className="stack">
        <h3>Save your {COUNT} colors as a picture</h3>
        <p>A tall picture for your phone with your season and your six best colors, to keep for shopping.</p>
        <button type="button" className="btn btn--secondary" onClick={() => void download()} disabled={busy}>
          <Icon name="download" size={20} />
          {busy ? 'Making the picture…' : 'Download PNG'}
        </button>
        <p className="note" aria-live="polite">
          {problem ?? 'Free. The full report adds an HD card with your whole palette.'}
        </p>
      </div>
    </section>
  );
}
