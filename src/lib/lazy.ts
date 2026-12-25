import { useEffect, useSyncExternalStore } from 'react';
import { idle } from './analytics';

/**
 * A part of the page nobody needs until they use the tool. Its script stays out
 * of the first load and is fetched once the page has settled, so it is normally
 * there before anyone asks for it.
 */
export interface Lazy<T> {
  load: () => Promise<T>;
  get: () => T | null;
  subscribe: (listener: () => void) => () => void;
}

export function createLazy<T>(importer: () => Promise<T>): Lazy<T> {
  let value: T | null = null;
  let pending: Promise<T> | null = null;
  const listeners = new Set<() => void>();
  return {
    load: () =>
      (pending ??= importer().then(
        (loaded) => {
          value = loaded;
          listeners.forEach((listener) => listener());
          return loaded;
        },
        (err: unknown) => {
          // Forgotten, so the next ask tries again.
          pending = null;
          throw err;
        },
      )),
    get: () => value,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/**
 * A tab opened before a deploy asks for scripts that are gone; the fresh page
 * has the new ones. Reloads once per build and says whether it did, so a script
 * that is missing for another reason never causes a loop.
 */
export function reloadIfStale(): boolean {
  if (!navigator.onLine) return false;
  try {
    const key = `stale-script:${import.meta.url}`;
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, '1');
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}

/** Whether the part is here yet. `wanted` fetches it now instead of when the page is idle. */
export function useLazy<T>(lazy: Lazy<T>, wanted: boolean): boolean {
  useEffect(() => {
    if (wanted) lazy.load().catch(reloadIfStale);
    else
      void idle()
        .then(lazy.load)
        .catch(() => {
          /* asked for again when it is needed */
        });
  }, [lazy, wanted]);
  return useSyncExternalStore(lazy.subscribe, lazy.get, () => null) !== null;
}
