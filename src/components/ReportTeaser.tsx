import { REPORT_EXTRAS, type FullReportData } from '../lib/report';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { track } from '../lib/analytics';
import { CHECKOUT_VARIANT, openCheckout } from '../lib/checkout';
import { CARD_PRICE } from '../lib/price';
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

/**
 * The lookbook, shown with a worked example rather than described: one
 * photograph and the four pictures that come back. These are generated pictures
 * of a made-up person with soft summer coloring, and the page says so.
 */
const LOOKS = [
  { src: '/lookbook-example/knit.webp', label: 'Everyday knit', color: 'Dusty rose' },
  { src: '/lookbook-example/shirt.webp', label: 'Shirt for work', color: 'Slate blue' },
  { src: '/lookbook-example/coat.webp', label: 'Coat over a top', color: 'Gray navy' },
  { src: '/lookbook-example/scarf.webp', label: 'Scarf at the neck', color: 'Lavender' },
];

interface Props {
  report: FullReportData;
}

/**
 * The paywall under the free result. It leads with the one thing this visitor
 * does not know yet — which of the three kinds of their season they are — then
 * shows the lookbook, the part nobody can work out for themselves.
 */
export function ReportTeaser({ report }: Props) {
  const [opening, setOpening] = useState(false);
  const paywallRef = useRef<HTMLElement>(null);
  const siblings = SUBTYPES_BY_PARENT[report.season];

  // Counted once, when the paywall actually scrolls into view.
  useEffect(() => {
    const node = paywallRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      track('upgrade_prompt_viewed', { reason: 'result', price: CARD_PRICE, variant: CHECKOUT_VARIANT });
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const unlock = (event: MouseEvent<HTMLAnchorElement>) => {
    const stored = readResult(getResultSnapshot());
    if (import.meta.env.DEV || !stored || opening) return;
    event.preventDefault();
    setOpening(true);
    openCheckout(stored, 'result').then(
      (url) => window.location.assign(url),
      () => window.location.assign(FULL_REPORT_HREF),
    );
  };

  const cta = (
    <a className="btn btn--primary btn--block" href={FULL_REPORT_HREF} onClick={unlock} aria-busy={opening}>
      {opening ? 'Opening checkout…' : `Unlock my full report — ${import.meta.env.DEV ? 'preview' : CARD_PRICE}`}
    </a>
  );

  return (
    <section className="paywall stack-lg" aria-labelledby="paywall-heading" ref={paywallRef}>
      <div className="subtype-lock stack">
        <p className="paywall__kicker">Your subtype</p>
        <h2 id="paywall-heading">
          You're a {report.seasonName}. Unlock which of the 3 {report.seasonName} subtypes fits you.
        </h2>
        <p className="paywall__lede">
          Twelve-season analysis splits every season in three. Your reading already points to one of them — the
          full report names it and gives it its own ten shades.
        </p>
        <ul className="subtype-lock__list" aria-label={`The three kinds of ${report.seasonName.toLowerCase()}`}>
          {siblings.map((subtype) => (
            <li key={subtype.id}>
              <span className="subtype-lock__name">{subtype.name}</span>
              <span className="subtype-lock__mark">
                <Icon name="locked" size={18} />
                <span className="visually-hidden">Locked</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lookbook-peek stack">
        <p className="paywall__kicker">AI lookbook</p>
        <h3>See yourself in your colors before you buy anything</h3>
        <p>
          Send one photo and get four pictures of you wearing shades from your own palette — a knit, a work shirt, a
          coat and a scarf.
        </p>
        <div className="lookbook-peek__row">
          <figure className="lookbook-peek__before">
            <img src="/lookbook-example/before.webp" alt="Example: a woman in a mustard t-shirt, before" width={400} height={400} loading="lazy" decoding="async" />
            <figcaption>Your photo</figcaption>
          </figure>
          <span className="lookbook-peek__arrow" aria-hidden="true">
            →
          </span>
          <ul className="lookbook-peek__grid">
            {LOOKS.map((look) => (
              <li key={look.src}>
                <figure>
                  <img src={look.src} alt={`The same woman in a ${look.color.toLowerCase()} ${look.label.toLowerCase()}`} width={400} height={400} loading="lazy" decoding="async" />
                  <figcaption>{look.color}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
        <p className="note">Example with generated pictures of a soft summer. Yours are made from your own photo and palette.</p>
      </div>

      <div className="stack">
        <h3>Everything in the full report</h3>
        <ul className="paywall__list">
          {REPORT_EXTRAS.map((extra) => (
            <li key={extra.title}>
              <Icon name={extra.icon} size={20} />
              <strong>{extra.title}</strong>
              <span>{extra.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="stack">
        {cta}
        <p className="note paywall__small">One payment of {CARD_PRICE}. No subscription, no account.</p>
      </div>
    </section>
  );
}
