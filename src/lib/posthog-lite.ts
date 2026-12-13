/**
 * posthog-lite: the slice of posthog-js these sites use, ~3 KB instead of ~300 KB.
 *
 * State lives where posthog-js keeps it (`ph_<token>_posthog` in localStorage, and in
 * the same-named cookie for 'localStorage+cookie'), with the same JSON shape: returning
 * visitors keep their distinct_id, session and initial attribution, and a server that
 * reads the SDK's cookie still finds it. Events go one by one as JSON to
 * `<apiHost>/i/v0/e/`, which the site's /ev proxy forwards to PostHog.
 * Nothing here throws or blocks the page.
 */
export type Props = Record<string, unknown>;
export type LiteEvent = { event: string; properties: Props };
export type LiteConfig = {
  token: string;
  apiHost: string;
  persistence?: 'localStorage' | 'localStorage+cookie';
  /** 'history_change' also counts client-side navigations, like posthog-js. */
  capturePageview?: boolean | 'history_change';
  capturePageleave?: boolean;
  /** Last word on every event; return null to drop it. */
  beforeSend?: (event: LiteEvent) => LiteEvent | null;
};
export type PostHogLite = {
  capture(event: string, props?: Props): void;
  get_distinct_id(): string;
  get_session_id(): string;
  /** posthog-js createPersonProfile(): from now on events build a person (person_profiles 'identified_only'). */
  createPersonProfile(): void;
};

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pingdom|gtmetrix|bingpreview|facebookexternalhit|bytespider|ahrefs|semrush|gptbot|claudebot/i;
const CAMPAIGN = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gad_source', 'mc_cid', 'gclid', 'gclsrc', 'dclid', 'gbraid', 'wbraid', 'fbclid', 'msclkid', 'twclid', 'li_fat_id', 'igshid', 'ttclid', 'rdt_cid', 'epik', 'qclid', 'sccid', 'irclid', '_kx'];
/** Kept in the cookie as well, exactly the keys posthog-js puts there. */
const COOKIE_KEYS = ['$device_id', 'distinct_id', '$sesid', '$session_is_sampled', '$epp', '$initial_person_info', '$fbc', '$user_state'];
const IDLE_MS = 30 * 60 * 1000;
const MAX_SESSION_MS = 24 * 60 * 60 * 1000;

export function uuidv7(): string {
  const b = crypto.getRandomValues(new Uint8Array(16));
  let t = Date.now();
  for (let i = 5; i >= 0; i--, t = Math.floor(t / 256)) b[i] = t % 256;
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

const attempt = <T>(fn: () => T, fallback: T): T => {
  try {
    return fn();
  } catch {
    return fallback;
  }
};

const host = (url: string) => attempt(() => new URL(url).host, '') || '$direct';

/** posthog-js's truncateForCookie: at most 1000 characters once JSON- and URI-encoded. */
function cut(value: string): string {
  let out = '';
  let size = 0;
  for (const ch of value) {
    size += encodeURIComponent(JSON.stringify(ch).slice(1, -1)).length;
    if (size > 1000) break;
    out += ch;
  }
  return out;
}

function search(referrer: string): Props {
  const engine = referrer.match(/^https?:\/\/(?:[^/]*\.)?(google\.[^/?]*|bing\.com|yahoo\.com|duckduckgo\.com)/)?.[1].split('.')[0];
  if (!engine) return {};
  // The keyword comes from this page's referrer, whichever referrer is asked about: as posthog-js does it.
  const keyword = attempt(() => new URL(document.referrer).searchParams.get(engine === 'yahoo' ? 'p' : 'q'), null);
  return keyword ? { $search_engine: engine, ph_keyword: keyword } : { $search_engine: engine };
}

function campaign(url: string): Props {
  const q = attempt(() => new URL(url).searchParams, new URLSearchParams());
  return Object.fromEntries(CAMPAIGN.map((k) => [k, q.get(k) || null]));
}

type Info = { r?: string; u?: string };

/** posthog-js getPersonPropsFromInfo: what a referrer + landing URL pair says about a visit. */
function fromInfo({ r, u }: Info): Props {
  const props: Props = { $referrer: r, $referring_domain: r == null ? undefined : r === '$direct' ? r : host(r) };
  if (u) Object.assign(props, { $current_url: u, $host: host(u), $pathname: attempt(() => new URL(u).pathname, undefined) }, campaign(u));
  return r ? Object.assign(props, search(r)) : props;
}

const prefixed = (prefix: string, props: Props) =>
  Object.fromEntries(Object.entries(props).map(([k, v]) => [prefix + (k === '$current_url' && prefix === '$session_entry_' ? 'url' : k.replace(/^\$/, '')), v]));

function device(ua: string): Props {
  const browser = /Edg/.test(ua) ? 'Microsoft Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung Internet'
    : /FxiOS/.test(ua) ? 'Firefox iOS' : /Firefox/.test(ua) ? 'Firefox' : /CriOS/.test(ua) ? 'Chrome iOS' : /Chrome/.test(ua) ? 'Chrome'
    : /Safari/.test(ua) ? (/Mobile/.test(ua) ? 'Mobile Safari' : 'Safari') : undefined;
  const os = /Windows/.test(ua) ? 'Windows' : /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /CrOS/.test(ua) ? 'Chrome OS'
    : /Mac OS X/.test(ua) ? 'Mac OS X' : /Linux/.test(ua) ? 'Linux' : undefined;
  const type = /iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) ? 'Tablet' : /Mobi|iPhone|Android/.test(ua) ? 'Mobile' : 'Desktop';
  return { $browser: browser, $os: os, $device_type: type };
}

export function initPostHogLite(config: LiteConfig): PostHogLite {
  const key = `ph_${config.token}_posthog`;
  const withCookie = config.persistence === 'localStorage+cookie';
  const readCookie = () => attempt(() => {
    const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${key}=([^;]+)`));
    return m ? (JSON.parse(decodeURIComponent(m[1])) as Props) : {};
  }, {});
  // posthog-js lets the cookie speak for identity when both exist.
  const p: Props = { ...attempt(() => JSON.parse(localStorage.getItem(key) || '{}') as Props, {}), ...(withCookie ? readCookie() : {}) };
  let cookieDomain: string | undefined;
  const save = () => attempt(() => {
    localStorage.setItem(key, JSON.stringify(p));
    if (!withCookie) return;
    const value = encodeURIComponent(JSON.stringify(Object.fromEntries(COOKIE_KEYS.filter((k) => k in p).map((k) => [k, p[k]]))));
    const tail = `; expires=${new Date(Date.now() + 365 * 864e5).toUTCString()}; SameSite=Lax; path=/${location.protocol === 'https:' ? '; secure' : ''}`;
    // The first parent domain that takes a cookie, as posthog-js's cross_subdomain_cookie picks it.
    if (cookieDomain === undefined) {
      const parts = location.hostname.split('.');
      cookieDomain = '';
      for (let i = parts.length - 2; i >= 0 && !cookieDomain; i--) {
        const d = parts.slice(i).join('.');
        document.cookie = `${key}=${value}${tail}; domain=.${d}`;
        if (readCookie().distinct_id === p.distinct_id) cookieDomain = `; domain=.${d}`;
      }
    }
    document.cookie = `${key}=${value}${tail}${cookieDomain}`;
  }, undefined);

  if (typeof p.distinct_id !== 'string' || !p.distinct_id) {
    p.$device_id = uuidv7();
    p.distinct_id = p.$device_id;
  }
  p.$user_state ??= 'anonymous';
  const trim = (v: string) => (withCookie ? cut(v) : v.slice(0, 1000));
  p.$initial_person_info ??= { r: trim(document.referrer || '$direct'), u: trim(location.href) };
  save();

  // posthog-js keeps referrer, search and campaign params per tab, in sessionStorage under
  // the same key: the tab's first referrer sticks, a URL with campaign params replaces them.
  const s: Props = attempt(() => JSON.parse(sessionStorage.getItem(key) || '{}') as Props, {});
  Object.assign(s, search(document.referrer));
  s.$referrer ??= document.referrer || '$direct';
  s.$referring_domain ??= document.referrer ? host(document.referrer) : '$direct';
  const now = campaign(location.href);
  if (Object.values(now).some(Boolean)) Object.assign(s, now);
  attempt(() => sessionStorage.setItem(key, JSON.stringify(s)), undefined);

  const windowKey = `ph_${config.token}_window_id`;
  const windowId = attempt(() => sessionStorage.getItem(windowKey), null) || uuidv7();
  attempt(() => sessionStorage.setItem(windowKey, windowId), undefined);

  function sessionId(): string {
    const t = Date.now();
    // Another tab may have moved the session on since this one loaded.
    const stored = attempt(() => JSON.parse(localStorage.getItem(key) || '{}').$sesid as unknown, null);
    const mine = Array.isArray(p.$sesid) ? p.$sesid : [];
    let [last, id, start] = (Array.isArray(stored) && stored[0] > (mine[0] ?? 0) ? stored : mine) as [number?, string?, number?];
    if (!id || !last || !start || t - last > IDLE_MS || t - start > MAX_SESSION_MS) [id, start] = [uuidv7(), t];
    p.$sesid = [t, id, start];
    // Where this session came in, for $session_entry_* (posthog-js's $client_session_props).
    if ((p.$client_session_props as { sessionId?: string } | undefined)?.sessionId !== id) {
      p.$client_session_props = { sessionId: id, props: { r: (document.referrer || '$direct').slice(0, 1000), u: location.href.slice(0, 1000) } };
    }
    save();
    return id;
  }

  const ua = navigator.userAgent || '';
  const brands = (navigator as { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands || [];
  const isBot = Boolean(navigator.webdriver) || BOT.test(ua) || brands.some((b) => BOT.test(b.brand));
  let setOnceSent = false;
  let lastView: { id: string; path: string; at: number } | null = null;

  function send(event: string, props: Props = {}, beacon = false): string | undefined {
    if (isBot) return undefined;
    return attempt(() => {
      const uuid = uuidv7();
      const session = sessionId();
      const person = p.$epp === true || p.$user_state === 'identified';
      const entry = fromInfo((p.$client_session_props as { props?: Info } | undefined)?.props || {});
      const extra: Props = Object.fromEntries(Object.entries(prefixed('$session_entry_', entry)).filter(([, v]) => v != null && v !== ''));
      // Person properties go once per page load, and only for a person (person_profiles 'identified_only').
      if (person && !setOnceSent) {
        setOnceSent = true;
        extra.$set_once = { ...prefixed('$initial_', fromInfo(p.$initial_person_info as Info)), ...entry };
      }
      const pageview = event === '$pageview' ? { $pageview_id: uuid, title: document.title } : {};
      const prev = (event === '$pageview' || event === '$pageleave') && lastView
        ? { $prev_pageview_id: lastView.id, $prev_pageview_pathname: lastView.path, $prev_pageview_duration: (Date.now() - lastView.at) / 1000 } : {};
      const properties: Props = {
        ...device(ua),
        $current_url: location.href, $host: location.host, $pathname: location.pathname, $raw_user_agent: ua.slice(0, 1000),
        $browser_language: navigator.language, $browser_language_prefix: navigator.language?.split('-')[0], $screen_height: screen.height, $screen_width: screen.width,
        $viewport_height: innerHeight, $viewport_width: innerWidth, $timezone: attempt(() => Intl.DateTimeFormat().resolvedOptions().timeZone, undefined),
        $timezone_offset: new Date().getTimezoneOffset(), $lib: 'web', $lib_version: 'lite-1.0.0', $device_id: p.$device_id, ...s, ...pageview, ...prev, ...props, ...extra,
        $session_id: session, $window_id: windowId, $process_person_profile: person, $is_identified: p.$user_state === 'identified', token: config.token, distinct_id: p.distinct_id,
      };
      const out = config.beforeSend ? config.beforeSend({ event, properties }) : { event, properties };
      if (!out) return undefined;
      if (event === '$pageview') lastView = { id: uuid, path: location.pathname, at: Date.now() };
      const body = JSON.stringify({ api_key: config.token, event: out.event, distinct_id: p.distinct_id, properties: out.properties, uuid });
      const url = `${config.apiHost}/i/v0/e/`;
      if (beacon && navigator.sendBeacon?.(url, new Blob([body], { type: 'application/json' }))) return uuid;
      void fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => undefined);
      return uuid;
    }, undefined);
  }

  if (config.capturePageview) {
    send('$pageview');
    if (config.capturePageview === 'history_change') {
      let path = location.pathname;
      const changed = () => {
        if (location.pathname === path) return;
        path = location.pathname;
        send('$pageview');
      };
      for (const method of ['pushState', 'replaceState'] as const) {
        const original = history[method];
        history[method] = function (this: History, ...args: Parameters<History['pushState']>) {
          const result = original.apply(this, args);
          attempt(changed, undefined);
          return result;
        };
      }
      addEventListener('popstate', () => attempt(changed, undefined));
    }
  }
  if (config.capturePageleave) addEventListener('pagehide', () => void send('$pageleave', {}, true));

  return {
    capture: (event, props) => void send(event, props),
    get_distinct_id: () => p.distinct_id as string,
    get_session_id: () => sessionId(),
    createPersonProfile() {
      if (p.$epp === true || p.$user_state === 'identified') return;
      p.$epp = true;
      save();
      send('$set', { $set: {} });
    },
  };
}
