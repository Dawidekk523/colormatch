import { initPostHogLite, type PostHogLite } from './posthog-lite';
import { redact } from './redact';

/**
 * PostHog, shared project "Rosnące apki" (every event carries app=getcolormatch.com),
 * through the zero-dependency posthog-lite client. It starts once the page is idle and an event captured earlier waits
 * for the same promise, so it never costs first paint. Only the live host reports.
 * Events carry the season and the route taken, never the photo or anything read from it,
 * and addresses go out without the report token or the checkout id.
 */
const TOKEN = 'phc_oefH8qAXsjNKGyATiEUBs49yeecsxjUjyqxFVmzdynp8';

const APP = 'getcolormatch.com';

type Props = Record<string, string | number | boolean | null | undefined>;

let posthogPromise: Promise<PostHogLite | null> | null = null;

/** Once the page has loaded and the browser has nothing better to do. */
export const idle = () =>
  new Promise<void>((resolve) => {
    const go = () => ('requestIdleCallback' in window ? requestIdleCallback(() => resolve()) : setTimeout(resolve, 1));
    if (document.readyState === 'complete') go();
    else addEventListener('load', go, { once: true });
  });

export function loadAnalytics(): Promise<PostHogLite | null> {
  if (typeof window === 'undefined' || !/^(www\.)?getcolormatch\.com$/.test(location.hostname)) {
    return Promise.resolve(null);
  }

  posthogPromise ??= idle()
    .then(() =>
      initPostHogLite({
        token: TOKEN,
        apiHost: '/ev',
        persistence: 'localStorage',
        capturePageview: 'history_change',
        capturePageleave: true,
        beforeSend: (event) => {
          event.properties = { ...redact(event.properties), app: APP };
          return event;
        },
      }),
    )
    .catch(() => null);

  return posthogPromise;
}

export function track(event: string, props?: Props): void {
  void loadAnalytics().then((posthog) => {
    try {
      posthog?.capture(event, props);
    } catch {
      // Analytics must never interrupt a conversion.
    }
  });
}

/** The anonymous id, handed to checkout so the server-side purchase joins the same funnel. */
export async function visitorId(): Promise<string | undefined> {
  const posthog = await Promise.race([loadAnalytics(), new Promise<null>((r) => setTimeout(() => r(null), 800))]);
  try {
    return posthog?.get_distinct_id() || undefined;
  } catch {
    return undefined;
  }
}
