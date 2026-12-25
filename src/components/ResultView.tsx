import { DEFAULT_LOCALE, getLocalizedWear, getStrings, type Locale, type LocaleStrings } from '../lib/i18n/client';
import type { ResultMetrics } from '../lib/metrics';
import { buildReport } from '../lib/report';
import { SEASONS, type SeasonId, type Undertone } from '../lib/seasons-data';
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
  locale?: Locale;
}

function confidenceWords(
  source: 'photo' | 'quiz',
  confidence: number,
  copy: LocaleStrings['result']['confidence'],
): string {
  if (source === 'photo') {
    if (confidence >= 0.66) return copy.photoHigh;
    if (confidence >= 0.33) return copy.photoMid;
    return copy.photoLow;
  }
  if (confidence >= 0.66) return copy.quizHigh;
  if (confidence >= 0.33) return copy.quizMid;
  return copy.quizLow;
}

export function ResultView({
  season,
  undertone,
  source,
  confidence,
  onRestart,
  restartLabel,
  headingLevel = 2,
  showTeaser = true,
  metrics,
  locale = DEFAULT_LOCALE,
}: Props) {
  const t = getStrings(locale);
  const data = SEASONS[season];
  const locSeason = t.seasons[season];
  const wear = getLocalizedWear(locale, season);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const effectiveRestartLabel = restartLabel ?? t.result.defaultRestartLabel;

  return (
    <div className="result stack-lg" data-season={season}>
      {onRestart ? (
        <div className="result-bar">
          <p className="result-bar__label">
            <span className="result-bar__chip" style={{ background: data.accent }} aria-hidden="true" />
            {locSeason.name} — {source === 'photo' ? t.result.sourceBarPhoto : t.result.sourceBarQuiz}
          </p>
          <button type="button" className="btn btn--secondary btn--small" onClick={onRestart}>
            {effectiveRestartLabel}
          </button>
        </div>
      ) : null}

      <div className="result__head">
        <Heading className="result__season">{locSeason.name}</Heading>
        <p className="lede">
          {locSeason.tagline}. {locSeason.description}
        </p>
        <dl className="result__facts">
          <div>
            <dt>{t.result.factUndertone}</dt>
            <dd>{t.undertones[undertone]}</dd>
          </div>
          <div>
            <dt>{t.result.factBasedOn}</dt>
            <dd>{source === 'photo' ? t.result.basedOnPhoto : t.result.basedOnQuiz}</dd>
          </div>
          <div>
            <dt>{t.result.factConfidence}</dt>
            <dd>{confidenceWords(source, confidence, t.result.confidence)}</dd>
          </div>
        </dl>
      </div>

      <Swatches
        title={t.result.swatchesTitle(FREE_COLOR_COUNT, locSeason.name)}
        description={t.result.swatchesDescription}
        swatches={wear.slice(0, FREE_COLOR_COUNT)}
        locale={locale}
      />

      <section className="stack">
        <h3>{t.result.tipsHeading}</h3>
        <ul className="tips">
          {locSeason.tips.map((tip) => (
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
            copy={t.result}
          />
          <ReportTeaser report={buildReport({ season, undertone, source, confidence, metrics })} locale={locale} />
          <FreeCard season={season} locale={locale} />
        </>
      ) : null}

      {onRestart ? (
        <div className="cluster">
          <a className="btn btn--quiet" href={t.result.compareAllHref}>
            {t.result.compareAllSeasons}
          </a>
        </div>
      ) : null}

      <p className="note">{t.result.disclaimer}</p>
    </div>
  );
}

/**
 * The rest of this visitor's palette, shown as what it is: there, theirs, and
 * not yet opened. The chips carry the real colors under a blur; the names and
 * codes are not on the page at all until the report is bought.
 */
function LockedPalette({
  more,
  neutrals,
  avoid,
  hexes,
  copy,
}: {
  more: number;
  neutrals: number;
  avoid: number;
  hexes: string[];
  copy: LocaleStrings['result'];
}) {
  const groups = [
    { label: copy.lockedMore(more), from: 0, count: more },
    { label: copy.lockedNeutrals(neutrals), from: more, count: neutrals },
    { label: copy.lockedAvoid(avoid), from: more + neutrals, count: avoid },
  ];
  return (
    <section className="locked stack" aria-label={copy.lockedAriaLabel}>
      <h3>{copy.lockedHeading}</h3>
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
