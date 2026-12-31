import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  getResultSnapshot,
  getServerResultSnapshot,
  readResult,
  type StoredResult,
  subscribeResult,
} from '../lib/result-storage';
import { buildCard, readCard, type CardPayload } from '../lib/card';
import { buildReport } from '../lib/report';
import { syncSavedReport } from '../lib/saved-report';
import { SEASONS, type SeasonId } from '../lib/seasons-data';
import { FullReport } from './FullReport';
import { PaletteCard } from './PaletteCard';
import { ReportLink } from './ReportLink';
import { ResultView } from './ResultView';
import { SavedReportLink } from './SavedReportLink';

type Remote =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'found'; result: StoredResult; paid: boolean; refunded: boolean; card: CardPayload | null }
  | { kind: 'missing' }
  | { kind: 'error' };

const isToken = (value: string | null): value is string => Boolean(value && /^[0-9a-f]{32}$/.test(value));

/**
 * Polar sends the buyer back here as soon as the card is charged, which can be
 * a few seconds before its webhook marks the result paid. The page asks again
 * every two seconds for a minute instead of leaving a paid buyer looking at
 * "still being confirmed" until they think of reloading.
 */
const POLL_EVERY_MS = 2_000;
const POLL_FOR_MS = 60_000;

type Confirming = 'idle' | 'polling' | 'gave-up';

/** Where a buyer writes when a payment never clears; the address receipts come from. */
const SUPPORT_EMAIL = 'hello@getcolormatch.com';

/**
 * The page a receipt email links to. There is no account to sign in to: the
 * token in the address is the whole key, which is why it is long and random.
 * A result computed in this very browser is shown immediately, so the page is
 * never blank while the payment is still being confirmed.
 */
const PREVIEW_SEASONS: SeasonId[] = ['spring', 'summer', 'autumn', 'winter'];

/**
 * `?preview=summer` draws the bought report from sample figures without a
 * payment, so the page can be looked at while it is being built. It works on a
 * development server only: on the live site it would hand out the paid report
 * for free.
 */
function previewSeason(local: SeasonId | null): SeasonId | null {
  if (!import.meta.env.DEV || typeof window === 'undefined') return null;
  const value = new URLSearchParams(window.location.search).get('preview');
  if (!value) return null;
  // Without a named season the preview follows whatever this browser last
  // worked out, so a photo can be tested end to end in one go.
  if (value === '1' || value === 'true' || value === 'me') return local ?? 'summer';
  return PREVIEW_SEASONS.includes(value as SeasonId) ? (value as SeasonId) : null;
}

export function PaidResult() {
  const [remote, setRemote] = useState<Remote>({ kind: 'idle' });
  const [preview, setPreview] = useState<SeasonId | null>(null);
  const [paidToken, setPaidToken] = useState<string | null>(null);
  const [confirming, setConfirming] = useState<Confirming>('idle');
  // Bumped after every repeat ask, so a failed one still schedules the next.
  const [attempt, setAttempt] = useState(0);
  const pollStarted = useRef<number | null>(null);

  const snapshot = useSyncExternalStore(subscribeResult, getResultSnapshot, getServerResultSnapshot);
  const local = useMemo(() => readResult(snapshot), [snapshot]);

  useEffect(() => {
    // oxlint-disable-next-line react-hooks-js/set-state-in-effect
    setPreview(previewSeason(local?.season ?? null));
  }, [local]);

  /**
   * A quiet load is a repeat while the payment clears: if it fails, the page
   * keeps what it is showing and the next attempt tries again.
   */
  const load = useCallback(async (token: string, signal: AbortSignal, quiet = false) => {
    try {
      const response = await fetch(`/api/result/${token}`, { signal });
      if (response.status === 404) {
        setRemote({ kind: 'missing' });
        return;
      }
      if (!response.ok) throw new Error('bad status');
      const body = (await response.json()) as {
        found?: boolean;
        paid?: boolean;
        refunded?: boolean;
        result?: StoredResult;
        card?: unknown;
      };
      if (!body.found || !body.result) {
        setRemote({ kind: 'missing' });
        return;
      }
      setRemote({
        kind: 'found',
        result: body.result,
        paid: Boolean(body.paid),
        refunded: Boolean(body.refunded),
        card: readCard(body.card),
      });
    } catch (err) {
      if ((err as Error)?.name === 'AbortError' || quiet) return;
      setRemote({ kind: 'error' });
    }
  }, []);

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('t');
    if (!isToken(token)) return;
    const controller = new AbortController();
    // oxlint-disable-next-line react-hooks-js/set-state-in-effect
    setRemote({ kind: 'loading' });
    setPaidToken(token);
    void load(token, controller.signal);
    return () => controller.abort();
  }, [load]);

  const awaitingPayment = remote.kind === 'found' && !remote.paid && !remote.refunded;

  // The browser that paid keeps a way back. Once that is noted the checkout id
  // has done its work, so it leaves the address: a link copied or bookmarked
  // from there is then the same one the button gives.
  useEffect(() => {
    if (!paidToken || (remote.kind !== 'found' && remote.kind !== 'missing')) return;
    const url = new URL(window.location.href);
    const fromCheckout = url.searchParams.has('checkout_id');
    const state = remote.kind === 'missing' || remote.refunded ? 'gone' : remote.paid ? 'paid' : 'unpaid';
    syncSavedReport(paidToken, { state, fromCheckout });
    if (state === 'paid' && fromCheckout) {
      url.searchParams.delete('checkout_id');
      window.history.replaceState(window.history.state, '', url);
    }
  }, [paidToken, remote]);

  // Back from checkout and not paid yet: ask again until the webhook lands.
  useEffect(() => {
    if (!awaitingPayment || !paidToken) return;
    const fromCheckout = new URLSearchParams(window.location.search).has('checkout_id');
    // Without a checkout id (the link in an email) it only asks again after
    // "Check again" is pressed.
    if (!fromCheckout && pollStarted.current === null) return;
    pollStarted.current ??= Date.now();
    if (Date.now() - pollStarted.current >= POLL_FOR_MS) {
      // oxlint-disable-next-line react-hooks-js/set-state-in-effect
      setConfirming('gave-up');
      return;
    }
    setConfirming('polling');
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void load(paidToken, controller.signal, true).then(() => {
        if (!controller.signal.aborted) setAttempt((count) => count + 1);
      });
    }, POLL_EVERY_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [awaitingPayment, paidToken, attempt, load]);

  const checkAgain = useCallback(() => {
    pollStarted.current = Date.now();
    setConfirming('polling');
    setAttempt((count) => count + 1);
  }, []);

  const result = remote.kind === 'found' ? remote.result : local;
  const paid = remote.kind === 'found' && remote.paid;

  if (preview) {
    const source = local && local.season === preview ? local : null;
    const report = buildReport({
      season: preview,
      undertone: source?.undertone ?? SEASONS[preview].undertone,
      source: source?.source ?? 'quiz',
      confidence: source?.confidence ?? 0.72,
      metrics: source?.metrics,
    });
    return (
      <div className="stack-lg paid-result">
        <p className="note">
          Preview of the full report{source ? ', built from the result in this browser' : ', built from sample figures'}. Nothing has been paid for.
        </p>
        <FullReport report={report} />
      </div>
    );
  }

  if (!result) {
    if (remote.kind === 'loading') return <p className="note">Opening your report…</p>;
    if (remote.kind === 'error') {
      return (
        <div className="stack">
          <p className="lede">We could not open your report just now.</p>
          <p className="note">
            Your link still works. Please try it again in a few minutes.
          </p>
        </div>
      );
    }
    return (
      <div className="stack">
        <p className="lede">There is nothing to show here yet.</p>
        <p className="note">
          This page opens a color report that has already been paid for. If you came from an email, use the link in
          it again; otherwise start with the free color report.
        </p>
        <a className="btn btn--primary" href="/">
          Get your colors
        </a>
        <SavedReportLink />
      </div>
    );
  }

  const season = SEASONS[result.season];
  // A card bought before a palette revision is served as it was sold; one made
  // in this browser is built from what is on the site today.
  const stored = remote.kind === 'found' ? remote.card : null;
  const card = paid ? (stored ?? buildCard(result.season, result.undertone, result.metrics)) : null;

  return (
    <div className="stack-lg paid-result">
      {paid ? (
        <div className="stack">
          <p className="lede">Your {season.name} report is ready.</p>
          <p className="note">
            Save the link to this report. It opens the report on any device, even if the receipt email never
            reaches you. Anyone with the link can open it.
          </p>
          {paidToken ? <ReportLink token={paidToken} /> : null}
        </div>
      ) : remote.kind === 'found' && remote.refunded ? (
        <p className="note">This order was refunded, so the full report is no longer included. Your free colors are below.</p>
      ) : remote.kind === 'found' ? (
        <div className="stack" aria-live="polite">
          <p className="note">
            {confirming === 'gave-up' ? (
              <>
                Your payment has not been confirmed yet. It usually takes a few seconds, now and then a few minutes. The
                email with your report link is sent the moment it clears. Before you close this page, copy the link
                below: it opens the report too, once the payment clears. If nothing arrives within an hour, write to{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the email you paid with.
              </>
            ) : confirming === 'polling' ? (
              'Confirming your payment… Your colors are below in the meantime, and the full report opens here by itself as soon as it clears.'
            ) : (
              'Payment is still being confirmed. Your colors are below in the meantime; check again in a moment, or open the link in your receipt email.'
            )}
          </p>
          {confirming !== 'polling' ? (
            <div className="cluster">
              <button type="button" className="btn btn--secondary btn--small" onClick={checkAgain}>
                Check again
              </button>
            </div>
          ) : null}
          {confirming === 'gave-up' && paidToken ? <ReportLink token={paidToken} /> : null}
        </div>
      ) : (
        <div className="stack">
          <p className="note">This is the free report held in this browser.</p>
          <SavedReportLink />
        </div>
      )}

      {paid ? (
        <FullReport
          token={paidToken ?? undefined}
          report={buildReport({
            season: result.season,
            undertone: result.undertone,
            source: result.source,
            confidence: result.confidence,
            metrics: card?.metrics ?? result.metrics,
            palette: card ? { wear: card.wear, neutrals: card.neutrals, avoid: card.avoid } : undefined,
          })}
        />
      ) : (
        <ResultView
          season={result.season}
          undertone={result.undertone}
          source={result.source}
          confidence={result.confidence}
          // While a payment for this very result is being confirmed, offering
          // to buy it again would only lead to a second charge.
          showTeaser={!awaitingPayment}
        />
      )}

      {card ? <PaletteCard card={card} /> : null}
    </div>
  );
}
