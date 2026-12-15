import { buildReport, type ResultMetrics } from '../lib/report';
import { SEASONS, UNDERTONE_LABEL, type SeasonId, type Undertone } from '../lib/seasons-data';
import { FreeCard } from './FreeCard';
import { Icon } from './Icon';
import { ReportTeaser } from './ReportTeaser';
import { Swatches } from './Swatches';

/** How many of the season's colors the free result names. */
export const FREE_COLOR_COUNT = 6;

interface Props {
  season: SeasonId;
  undertone: Undertone;
  source: 'photo' | 'quiz';
  confidence: number;
  /** The reading behind the result, when the browser still has it. */
  metrics?: ResultMetrics;
  onRestart?: () => void;
  restartLabel?: string;
  headingLevel?: 2 | 3;
  /** Off on the bought report, where the full thing is already on the page. */
  showTeaser?: boolean;
}

function confidenceWords(source: 'photo' | 'quiz', confidence: number): string {
  if (source === 'photo') {
    if (confidence >= 0.66) return 'The light and the skin tone in the photo agreed: one direction.';
    if (confidence >= 0.33) return 'The light and the skin tone in the photo leaned one way, but not strongly.';
    return 'This was a close call — the light and skin tone in the photo did not settle it, so the seasons next door are worth trying too.';
  }
  if (confidence >= 0.66) return 'The answers pointed clearly in one direction.';
  if (confidence >= 0.33) return 'The answers leaned one way, but not strongly.';
  return 'This was a close call — the other seasons next door are worth trying too.';
}

export function ResultView({
  season,
  undertone,
  source,
  confidence,
  onRestart,
  restartLabel = 'Start over',
  headingLevel = 2,
  showTeaser = true,
  metrics,
}: Props) {
  const data = SEASONS[season];
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <div className="result stack-lg" data-season={season}>
      {onRestart ? (
        <div className="result-bar">
          <p className="result-bar__label">
            <span className="result-bar__chip" style={{ background: data.accent }} aria-hidden="true" />
            {data.name} — {source === 'photo' ? 'read from your photo' : 'from your quiz answers'}
          </p>
          <button type="button" className="btn btn--secondary btn--small" onClick={onRestart}>
            {restartLabel}
          </button>
        </div>
      ) : null}

      <div className="result__head">
        <Heading className="result__season">{data.name}</Heading>
        <p className="lede">{data.tagline}. {data.description}</p>
        <dl className="result__facts">
          <div>
            <dt>Possible undertone</dt>
            <dd>{UNDERTONE_LABEL[undertone]}</dd>
          </div>
          <div>
            <dt>Based on</dt>
            <dd>{source === 'photo' ? 'The photo you chose' : 'Your quiz answers'}</dd>
          </div>
          <div>
            <dt>How sure is this</dt>
            <dd>{confidenceWords(source, confidence)}</dd>
          </div>
        </dl>
      </div>

      <Swatches
        title={`Your ${FREE_COLOR_COUNT} best colors: ${data.name}`}
        description="These are the colors that usually work best near your face — tops, scarves, glasses and lipstick."
        swatches={data.wear.slice(0, FREE_COLOR_COUNT)}
      />

      <section className="stack">
        <h3>Two things to try this week</h3>
        <ul className="tips">
          {data.tips.slice(0, 2).map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      {showTeaser ? (
        <>
          <LockedPalette
            more={data.wear.length - FREE_COLOR_COUNT}
            neutrals={data.neutrals.length}
            avoid={data.avoid.length}
            hexes={[...data.wear.slice(FREE_COLOR_COUNT), ...data.neutrals, ...data.avoid].map((s) => s.hex)}
          />
          <ReportTeaser report={buildReport({ season, undertone, source, confidence, metrics })} />
          <FreeCard season={season} />
        </>
      ) : null}

      {onRestart ? (
        <div className="cluster">
          <a className="btn btn--quiet" href="/color-seasons/">
            Compare all four seasons
          </a>
        </div>
      ) : null}

      <p className="note">
        This is a guide for choosing clothes, not a measurement. Screens, lighting and make-up all change
        how color looks, and it is not any kind of health or medical assessment. If a color makes you
        feel good, wear it.
      </p>


    </div>
  );
}

/**
 * The rest of this visitor's palette, shown as what it is: there, theirs, and
 * not yet opened. The chips carry the real colors under a blur; the names and
 * codes are not on the page at all until the report is bought.
 */
function LockedPalette({ more, neutrals, avoid, hexes }: { more: number; neutrals: number; avoid: number; hexes: string[] }) {
  const groups = [
    { label: `${more} more colors to wear`, from: 0, count: more },
    { label: `${neutrals} best neutrals`, from: more, count: neutrals },
    { label: `${avoid} colors to be careful with`, from: more + neutrals, count: avoid },
  ];
  return (
    <section className="locked stack" aria-label="The rest of your palette, in the full report">
      <h3>The rest of your palette</h3>
      {groups.map((group) => (
        <div key={group.label} className="locked__group">
          <p className="locked__label">
            <Icon name="locked" size={18} />
            {group.label}
          </p>
          <ul className="locked__chips" aria-hidden="true">
            {hexes.slice(group.from, group.from + group.count).map((hex, index) => (
              <li key={`${hex}-${index}`} style={{ background: hex }} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
