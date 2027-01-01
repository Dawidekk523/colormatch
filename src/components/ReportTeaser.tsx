import type { FullReportData } from '../lib/report';
import { REPORT_EXTRAS } from '../lib/report-extras';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { track } from '../lib/analytics';
import { CHECKOUT_VARIANT, openCheckout } from '../lib/checkout';
import { DEFAULT_LOCALE, getStrings, type Locale } from '../lib/i18n/client';
import { priceForLocale } from '../lib/price';
import { getResultSnapshot, readResult } from '../lib/result-storage';
import { SUBTYPES_BY_PARENT } from '../lib/subtypes';
import { Icon } from './Icon';

/**
 * On a development machine the button opens the report itself, so the paid page
 * can be looked at while it is being built. Everywhere else it opens checkout
 * straight from the result; the pricing page is the fallback when that fails or
 * JavaScript is off.
 */
const FULL_REPORT_HREF = import.meta.env.DEV ? '/result/?preview=1' : '/pricing/';

const LOOK_SRCS = [
  '/lookbook-example/knit.webp',
  '/lookbook-example/shirt.webp',
  '/lookbook-example/coat.webp',
  '/lookbook-example/scarf.webp',
];

interface Props {
  report: FullReportData;
  locale?: Locale;
}

/**
 * The paywall under the free result. It leads with the one thing this visitor
 * does not know yet — which of the three kinds of their season they are — then
 * shows the lookbook, the part nobody can work out for themselves.
 */
export function ReportTeaser({ report, locale = DEFAULT_LOCALE }: Props) {
  const t = getStrings(locale);
  const localPrice = priceForLocale(locale);
  const seasonName = t.seasons[report.season].name;
  const [opening, setOpening] = useState(false);
  const paywallRef = useRef<HTMLElement>(null);
  const siblings = SUBTYPES_BY_PARENT[report.season];

  // Counted once, when the paywall actually scrolls into view.
  useEffect(() => {
    const node = paywallRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      track('upgrade_prompt_viewed', {
        reason: 'result',
        price: localPrice,
        variant: CHECKOUT_VARIANT,
        ...(locale !== 'en' ? { locale } : {}),
      });
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [locale, localPrice]);

  const unlock = (event: MouseEvent<HTMLAnchorElement>) => {
    const stored = readResult(getResultSnapshot());
    if (import.meta.env.DEV || !stored || opening) return;
    event.preventDefault();
    setOpening(true);
    openCheckout(stored, 'result', locale !== 'en' ? locale : undefined).then(
      (url) => window.location.assign(url),
      () => window.location.assign(FULL_REPORT_HREF),
    );
  };

  const priceDisplay = import.meta.env.DEV ? 'preview' : localPrice;
  const cta = (
    <a className="btn btn--primary btn--block" href={FULL_REPORT_HREF} onClick={unlock} aria-busy={opening}>
      {opening ? t.teaser.openingCheckout : t.teaser.unlockCta(priceDisplay)}
    </a>
  );

  return (
    <section className="paywall stack-lg" aria-labelledby="paywall-heading" ref={paywallRef}>
      <div className="subtype-lock stack">
        <p className="paywall__kicker">{t.teaser.subtypeKicker}</p>
        <h2 id="paywall-heading">{t.teaser.subtypeHeading(seasonName)}</h2>
        <p className="paywall__lede">{t.teaser.subtypeLede}</p>
        <ul className="subtype-lock__list" aria-label={t.teaser.subtypeListAria(seasonName)}>
          {siblings.map((subtype) => (
            <li key={subtype.id}>
              <span className="subtype-lock__name">{t.subtypes[subtype.id] ?? subtype.name}</span>
              <span className="subtype-lock__mark">
                <Icon name="locked" size={18} />
                <span className="visually-hidden">{t.teaser.lockedSr}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lookbook-peek stack">
        <p className="paywall__kicker">{t.teaser.lookbookKicker}</p>
        <h3>{t.teaser.lookbookHeading}</h3>
        <p>{t.teaser.lookbookDescription}</p>
        <div className="lookbook-peek__row">
          <figure className="lookbook-peek__before">
            <img
              src="/lookbook-example/before.webp"
              alt={t.teaser.lookbookBeforeAlt}
              width={400}
              height={400}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{t.teaser.lookbookBeforeCaption}</figcaption>
          </figure>
          <span className="lookbook-peek__arrow" aria-hidden="true">
            →
          </span>
          <ul className="lookbook-peek__grid">
            {LOOK_SRCS.map((src, index) => {
              const look = t.teaser.lookbookLooks[index]!;
              return (
                <li key={src}>
                  <figure>
                    <img src={src} alt={look.alt} width={400} height={400} loading="lazy" decoding="async" />
                    <figcaption>{look.color}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="note">{t.teaser.lookbookNote}</p>
      </div>

      <div className="stack">
        <h3>{t.teaser.extrasHeading}</h3>
        <ul className="paywall__list">
          {REPORT_EXTRAS.map((extra, index) => {
            const copy = t.teaser.extras[index] ?? extra;
            return (
              <li key={extra.title}>
                <Icon name={extra.icon} size={20} />
                <strong>{copy.title}</strong>
                <span>{copy.detail}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="stack">
        {cta}
        <p className="note paywall__small">{t.teaser.priceNote(localPrice)}</p>
        {t.teaser.englishReportNote ? <p className="note paywall__small">{t.teaser.englishReportNote}</p> : null}
      </div>
    </section>
  );
}
