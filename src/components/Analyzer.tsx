import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { AnalysisError } from '../lib/analysis-error';
import { ACCEPT_ATTRIBUTE, checkFile } from '../lib/image-input';
import { DEFAULT_LOCALE, getStrings, type Locale } from '../lib/i18n/client';
import {
  clearResult,
  getResultSnapshot,
  getServerResultSnapshot,
  readResult,
  saveResult,
  subscribeResult,
} from '../lib/result-storage';
import { reloadIfStale, useLazy } from '../lib/lazy';
import { metricsFromPhoto } from '../lib/metrics';
import type { AnalysisResult } from '../lib/season';
import type { SeasonId } from '../lib/seasons-data';
import { track } from '../lib/analytics';
import { AnalysisProgress } from './AnalysisProgress';
import { lazyAnalysis, lazyResultView, ResultView } from './lazy-parts';
import { Photo } from './Photo';
import { PhotoTips } from './PhotoTips';
import { SavedReportLink } from './SavedReportLink';

type Status = 'idle' | 'working';

const SAMPLE_SRCS = [
  '/samples/light-warm.jpg',
  '/samples/light-cool.jpg',
  '/samples/golden-warm.jpg',
  '/samples/deep-cool.jpg',
];

/** Records the outcome only. It never blocks the result and never sends the photo. */
function reportAnonymously(season: SeasonId, source: 'photo' | 'quiz', locale: Locale) {
  track('core_action_completed', {
    tool: source,
    ok: true,
    season,
    ...(locale !== 'en' ? { locale } : {}),
  });
  void fetch('/api/analysis', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ season, source }),
    keepalive: true,
  }).catch(() => {
    /* the result is already on screen; analytics are optional */
  });
}

interface AnalyzerProps {
  /**
   * The comparison pages read as a document, so the sample faces there are
   * photographs with a caption underneath rather than framed cards.
   */
  bareSamples?: boolean;
  /**
   * On the palette pages the analyzer sits inside an article people came to
   * read. There a result saved on an earlier visit is not shown in place of the
   * upload panel, and the page only moves to a result made on this page. The
   * sample photos wait until they are near; elsewhere they are on the opening
   * screen and load at once.
   */
  embedded?: boolean;
  /** Page language; defaults to English so existing pages stay unchanged. */
  locale?: Locale;
  /** When the quiz sits on the same page, switch to it instead of navigating away. */
  onSwitchToQuiz?: () => void;
}

export function Analyzer({
  bareSamples = false,
  embedded = false,
  locale = DEFAULT_LOCALE,
  onSwitchToQuiz,
}: AnalyzerProps) {
  const t = getStrings(locale);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [previewLabel, setPreviewLabel] = useState<string>('');
  const [dragging, setDragging] = useState(false);
  const [ranHere, setRanHere] = useState(false);

  // The saved result is the source of truth, so a refresh and a fresh analysis
  // both arrive through the same path.
  const snapshot = useSyncExternalStore(subscribeResult, getResultSnapshot, getServerResultSnapshot);
  const stored = useMemo(() => readResult(snapshot), [snapshot]);
  const saved = stored?.source === 'photo' && (!embedded || ranHere) ? stored : null;
  // The upload panel stays until the result can take its place in one step.
  useLazy(lazyAnalysis, false);
  const resultReady = useLazy(lazyResultView, status === 'working' || Boolean(saved));
  const shown = resultReady ? saved : null;

  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = embedded ? 'photo-input-embedded' : 'photo-input';
  const resultRef = useRef<HTMLDivElement>(null);
  // Guards a second click landing while the first run is still going.
  const busyRef = useRef(false);
  // The reading finishes long before the stages on screen do, so whichever
  // arrives second releases the result.
  const readyRef = useRef<AnalysisResult | null>(null);
  const stagesDoneRef = useRef(false);

  const finish = useCallback((result: AnalysisResult) => {
    readyRef.current = null;
    stagesDoneRef.current = false;
    const show = () => {
      setStatus('idle');
      setRanHere(true);
      saveResult({
        season: result.season,
        undertone: result.undertone,
        confidence: result.confidence,
        source: 'photo',
        metrics: metricsFromPhoto(result),
      });
      reportAnonymously(result.season, 'photo', locale);
    };
    lazyResultView.load().then(show, () => {
      // The result is saved, so a fresh page opens on it.
      show();
      if (!reloadIfStale()) setError(t.analyzer.genericError);
    });
  }, [locale, t]);

  /** Called by whichever finishes last: the reading, or the stages on screen. */
  const release = useCallback(
    (result: AnalysisResult | null) => {
      if (result) readyRef.current = result;
      else stagesDoneRef.current = true;
      if (readyRef.current && stagesDoneRef.current) finish(readyRef.current);
    },
    [finish],
  );

  const stagesComplete = useCallback(() => release(null), [release]);

  const fail = useCallback(
    (err: unknown) => {
      readyRef.current = null;
      stagesDoneRef.current = false;
      setStatus('idle');
      track('core_action_completed', {
        tool: 'photo',
        ok: false,
        error: err instanceof AnalysisError ? err.kind : 'unknown',
        ...(locale !== 'en' ? { locale } : {}),
      });
      setError(
        err instanceof AnalysisError ? t.analyzer.analysisFailure[err.kind] : t.analyzer.genericError,
      );
    },
    [locale, t],
  );

  const run = useCallback(
    async (src: string, label: string) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setError(null);
      setPreviewLabel(label);
      setPreview(src);
      setStatus('working');
      track('core_action_started', { tool: 'photo', input: 'sample', ...(locale !== 'en' ? { locale } : {}) });
      try {
        const { analyzeImageSource } = await lazyAnalysis.load();
        release(await analyzeImageSource(src));
      } catch (err) {
        fail(err);
      } finally {
        busyRef.current = false;
      }
    },
    [fail, locale, release],
  );

  const runFile = useCallback(
    async (file: File) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setError(null);
      setPreviewLabel(t.analyzer.chosenPhotoLabel);
      setStatus('working');
      track('core_action_started', { tool: 'photo', input: 'upload', ...(locale !== 'en' ? { locale } : {}) });
      try {
        // The photo is decoded straight to the sizes we need, so nothing larger
        // than a thumbnail is ever held — any camera file is fair game.
        const { analyzeImageFile } = await lazyAnalysis.load();
        const { result, preview: thumbnail } = await analyzeImageFile(file);
        setPreview(thumbnail);
        release(result);
      } catch (err) {
        setPreview(null);
        fail(err);
      } finally {
        busyRef.current = false;
      }
    },
    [fail, locale, release, t],
  );

  const handleFile = useCallback(
    (file: File | null | undefined) => {
      const problem = checkFile(file);
      if (problem) {
        track('core_action_completed', {
          tool: 'photo',
          ok: false,
          error: problem,
          ...(locale !== 'en' ? { locale } : {}),
        });
        setError(t.analyzer.fileProblem[problem]);
        setStatus('idle');
        return;
      }
      void runFile(file!);
    },
    [locale, runFile, t],
  );

  // A screenshot or a copied photo can be pasted straight in. Some pages carry
  // two analyzers; only the one on screen takes the paste.
  const panelRef = useRef<HTMLDivElement>(null);
  const idle = status !== 'working' && !shown;
  useEffect(() => {
    if (!idle) return;
    const onPaste = (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      const file = [...(event.clipboardData?.files ?? [])].find((item) => item.type.startsWith('image/'));
      const panel = panelRef.current?.getBoundingClientRect();
      if (!file || !panel || panel.bottom < 0 || panel.top > window.innerHeight) return;
      event.preventDefault();
      handleFile(file);
    };
    document.addEventListener('paste', onPaste);
    return () => document.removeEventListener('paste', onPaste);
  }, [idle, handleFile]);

  const reset = useCallback(() => {
    readyRef.current = null;
    stagesDoneRef.current = false;
    clearResult();
    setPreview(null);
    setPreviewLabel('');
    setError(null);
    setStatus('idle');
    if (inputRef.current) inputRef.current.value = '';
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!shown) return;
    // The page is a different height once the result replaces the upload panel,
    // so the browser is left somewhere in the middle of it. Focus without the
    // scroll it would otherwise do, then put the top of the result on screen.
    const node = resultRef.current;
    node?.focus({ preventScroll: true });
    node?.scrollIntoView?.({ block: 'start' });
  }, [shown]);

  if (status === 'working') {
    return (
      <div className="analyzer analyzer--working stack">
        {preview ? (
          <p className="analyzer__preview-line">
            <img className="analyzer__preview" src={preview} alt="" width={96} height={96} />
            <span>{previewLabel}</span>
          </p>
        ) : null}
        <AnalysisProgress steps={t.analyzer.stages} onComplete={stagesComplete} />
      </div>
    );
  }

  if (shown) {
    return (
      <div className="analyzer analyzer--result" ref={resultRef} tabIndex={-1} aria-label={t.analyzer.resultAriaLabel}>
        <SavedReportLink locale={locale} />
        {preview ? (
          <p className="analyzer__preview-line">
            <img className="analyzer__preview" src={preview} alt="" width={96} height={96} />
            <span>{previewLabel}</span>
          </p>
        ) : null}
        <ResultView
          season={shown.season}
          undertone={shown.undertone}
          source="photo"
          confidence={shown.confidence}
          metrics={shown.metrics}
          onRestart={reset}
          restartLabel={t.analyzer.restartLabel}
          locale={locale}
        />
      </div>
    );
  }

  return (
    <div className="analyzer stack" ref={panelRef}>
      {embedded ? null : <SavedReportLink locale={locale} />}
      <div
        className={dragging ? 'dropzone dropzone--over' : 'dropzone'}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
      >
        <label className="btn btn--primary btn--block dropzone__button" htmlFor={inputId}>
          {t.analyzer.uploadButton}
        </label>
        <input
          ref={inputRef}
          id={inputId}
          className="visually-hidden"
          type="file"
          accept={ACCEPT_ATTRIBUTE}
          onChange={(e) => {
            const file = e.target.files?.[0];
            // Cleared so choosing the same photo again still fires a change.
            e.target.value = '';
            handleFile(file);
          }}
        />
        <PhotoTips locale={locale} />
      </div>

      <div className={bareSamples ? 'samples samples--bare' : 'samples'}>
        <p className="samples__title" id={`${inputId}-samples`}>
          {t.analyzer.samplesTitle}
        </p>
        <ul className="samples__row" aria-labelledby={`${inputId}-samples`}>
          {SAMPLE_SRCS.map((src, index) => {
            const label = t.analyzer.samples[src] ?? '';
            return (
              <li key={src}>
                <button
                  type="button"
                  className="samples__item"
                  onClick={() => run(src, label)}
                >
                  <Photo
                    src={src}
                    alt=""
                    sizes={
                      bareSamples
                        ? '(min-width: 62rem) 209px, min(265px, calc(50vw - 27px))'
                        : '(min-width: 30rem) 126px, calc(50vw - 27px)'
                    }
                    width={640}
                    height={640}
                    loading={embedded ? 'lazy' : 'eager'}
                    fetchPriority={!embedded && index === 0 ? 'high' : undefined}
                    decoding="async"
                  />
                  <span>{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}

      <p className="note">
        {t.analyzer.preferQuizPrefix}{' '}
        {onSwitchToQuiz ? (
          <button type="button" className="analyzer__switch-btn" onClick={onSwitchToQuiz}>
            {t.analyzer.preferQuizLink}
          </button>
        ) : (
          <a href="/color-analysis-quiz/">{t.analyzer.preferQuizLink}</a>
        )}
      </p>
    </div>
  );
}
