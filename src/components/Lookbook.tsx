import { useCallback, useEffect, useRef, useState } from 'react';
import { ACCEPT_ATTRIBUTE, checkFile, FILE_PROBLEM_MESSAGE } from '../lib/image-input';
import { shrinkForUpload } from '../lib/upload-photo';
import { Icon } from './Icon';

/** Must match CONSENT_WORDING in functions/api/lookbook/index.ts. */
const CONSENT = 'lookbook-2026-09-a';

interface Made {
  id: string;
  label: string;
  hex: string;
  src: string;
}

interface Catalogue {
  id: string;
  label: string;
}

interface Props {
  token: string;
}

type State =
  | { kind: 'checking' }
  | { kind: 'off' }
  | { kind: 'failed' }
  | { kind: 'ready'; catalogue: Catalogue[]; made: Made[] };

/** The server gives the model 90 s; past this the page stops waiting. */
const PICTURE_TIMEOUT_MS = 120_000;

/** A body that may not be JSON at all, such as an HTML error page from the edge. */
async function readJson<T>(response: Response): Promise<Partial<T>> {
  try {
    return (await response.json()) as Partial<T>;
  } catch {
    return {};
  }
}

/**
 * The one part of the site that sends a photograph anywhere, and it says so
 * before it does. The photo is not the one used for the reading — that one was
 * never kept — so it is chosen again here, deliberately, after the sentence
 * explaining where it goes and what comes back.
 */
export function Lookbook({ token }: Props) {
  const [state, setState] = useState<State>({ kind: 'checking' });
  const [agreed, setAgreed] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [done, setDone] = useState(0);
  const [problem, setProblem] = useState<string | null>(null);
  // The upload copy of the chosen photo, made once and reused for every look.
  const prepared = useRef<{ source: File; upload: Promise<File> } | null>(null);
  // The request in flight, so "Stop" can end it and the rest of the batch.
  const inFlight = useRef<AbortController | null>(null);
  const stopped = useRef(false);

  // The lookbook is paid for: a failed check must not hide it, only offer a retry.
  const load = useCallback(async () => {
    setState({ kind: 'checking' });
    try {
      const response = await fetch(`/api/lookbook?token=${token}`);
      if (!response.ok) throw new Error('bad status');
      const body = (await response.json()) as {
        available?: boolean;
        catalogue?: Catalogue[];
        looks?: Made[];
      };
      if (!body.available) {
        setState({ kind: 'off' });
        return;
      }
      setState({ kind: 'ready', catalogue: body.catalogue ?? [], made: body.looks ?? [] });
      if ((body.looks ?? []).length > 0) setAgreed(true);
    } catch {
      setState({ kind: 'failed' });
    }
  }, [token]);

  useEffect(() => {
    // oxlint-disable-next-line react-hooks-js/set-state-in-effect
    void load();
  }, [load]);

  // Leaving mid-picture throws away a paid minute of work; say so first.
  useEffect(() => {
    if (busy === null) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [busy]);

  const make = useCallback(
    async (lookId: string, file: File) => {
      setBusy(lookId);
      const controller = new AbortController();
      inFlight.current = controller;
      const timer = window.setTimeout(() => controller.abort(), PICTURE_TIMEOUT_MS);
      try {
        const form = new FormData();
        form.append('token', token);
        form.append('look', lookId);
        form.append('consent', CONSENT);
        form.append('photo', file);
        const response = await fetch('/api/lookbook', { method: 'POST', body: form, signal: controller.signal });
        const body = await readJson<{ look: Made; error: string }>(response);
        if (!response.ok || !body.look) {
          setProblem(
            body.error ??
              (response.status === 413
                ? 'That photo is too large to send. Please choose a smaller one.'
                : 'That picture could not be made. Please try again.'),
          );
          return false;
        }
        const made = body.look;
        setState((current) =>
          current.kind === 'ready'
            ? { ...current, made: [...current.made.filter((item) => item.id !== made.id), made] }
            : current,
        );
        return true;
      } catch {
        setProblem(
          stopped.current
            ? 'Stopped. Pictures already made are kept.'
            : 'That picture took too long or the connection dropped. Please try again.',
        );
        return false;
      } finally {
        window.clearTimeout(timer);
        inFlight.current = null;
        setBusy(null);
      }
    },
    [token],
  );

  const stop = useCallback(() => {
    stopped.current = true;
    inFlight.current?.abort();
  }, []);

  /**
   * One photo, four pictures: they are generated one after another rather than
   * at once, because each one is a minute of someone else's compute and a
   * failure halfway through should stop the rest.
   */
  const makeAll = useCallback(
    async (file: File, only?: string) => {
      const trouble = checkFile(file);
      if (trouble) {
        setProblem(FILE_PROBLEM_MESSAGE[trouble]);
        return;
      }
      setProblem(null);
      setDone(0);
      stopped.current = false;
      const wanted = state.kind === 'ready' ? state.catalogue.filter((l) => !only || l.id === only) : [];
      if (wanted.length === 0) return;
      if (prepared.current?.source !== file) prepared.current = { source: file, upload: shrinkForUpload(file) };
      setBusy('preparing');
      const upload = await prepared.current.upload;
      setBusy(null);
      for (const look of wanted) {
        if (stopped.current) break;
        const ok = await make(look.id, upload);
        if (!ok) break;
        setDone((count) => count + 1);
      }
    },
    [make, state],
  );

  const forget = useCallback(async () => {
    setProblem(null);
    try {
      const response = await fetch(`/api/lookbook?token=${token}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('bad status');
      setState((current) => (current.kind === 'ready' ? { ...current, made: [] } : current));
    } catch {
      setProblem('They could not be deleted just now. Please try again.');
    }
  }, [token]);

  if (state.kind === 'failed') {
    return (
      <section className="stack lookbook">
        <h3>Your lookbook</h3>
        <p className="note" role="alert">Your lookbook could not be opened just now.</p>
        <div className="cluster">
          <button type="button" className="btn btn--secondary btn--small" onClick={() => void load()}>
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (state.kind !== 'ready') return null;

  const { catalogue, made } = state;

  return (
    <section className="stack lookbook">
      <h3>Your lookbook</h3>
      <p>
        Four pictures of you wearing your own colors, made from a photo you choose here. Unlike the reading,
        this one does leave your device: the photo is sent to an image service, used once, and not stored by
        us. The pictures that come back are kept with this report and you can delete them at any time.
      </p>

      <label className="lookbook__consent">
        <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
        <span>
          I agree to my photo being sent to the image service to make these pictures, and I am the person in
          it.
        </span>
      </label>

      <div className="cluster lookbook__actions">
        <label className={agreed ? 'btn btn--secondary' : 'btn btn--secondary btn--off'}>
          {photo ? 'Choose a different photo' : 'Choose a photo'}
          <input
            className="visually-hidden"
            type="file"
            accept={ACCEPT_ATTRIBUTE}
            disabled={!agreed || busy !== null}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (!file) return;
              setPhoto(file);
              void makeAll(file);
            }}
          />
        </label>
        {photo && busy === null ? (
          <button type="button" className="btn btn--quiet" onClick={() => void makeAll(photo)}>
            Make all four again
          </button>
        ) : null}
        {busy !== null && busy !== 'preparing' ? (
          <button type="button" className="btn btn--quiet" onClick={stop}>
            Stop
          </button>
        ) : null}
      </div>

      <ul className="lookbook__grid">
        {catalogue.map((look) => {
          const picture = made.find((item) => item.id === look.id);
          const working = busy === look.id;
          return (
            <li key={look.id} className="lookbook__item">
              {picture ? (
                <a href={picture.src} target="_blank" rel="noopener" className="lookbook__picture">
                  <img
                    src={picture.src}
                    alt={`You wearing ${picture.label.toLowerCase()}`}
                    width={512}
                    height={512}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              ) : (
                <span className="lookbook__empty" aria-hidden="true">
                  <Icon name="picture" size={24} />
                </span>
              )}
              <span className="lookbook__label">
                {picture ? (
                  <span className="lookbook__chip" style={{ background: picture.hex }} aria-hidden="true" />
                ) : null}
                {look.label}
              </span>
              <div className="cluster">
                <button
                  type="button"
                  className="btn btn--quiet btn--small"
                  disabled={!agreed || !photo || busy !== null}
                  onClick={() => photo && void makeAll(photo, look.id)}
                >
                  {working ? 'Making it…' : picture ? 'Make it again' : 'Make this one'}
                </button>
                {picture ? (
                  <a className="btn btn--quiet btn--small" href={picture.src} download={`colormatch-${look.id}.png`}>
                    Download
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="note" aria-live="polite">
        {problem ??
          (busy
            ? `Making picture ${done + 1} of 4. Each one takes up to a minute.`
            : 'Head and shoulders works best here, so the clothes are actually in shot.')}
      </p>

      {made.length > 0 ? (
        <div className="cluster">
          <button type="button" className="btn btn--quiet btn--small" onClick={() => void forget()}>
            Delete my pictures
          </button>
        </div>
      ) : null}
    </section>
  );
}
