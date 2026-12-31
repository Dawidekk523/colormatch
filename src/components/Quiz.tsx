import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { DEFAULT_LOCALE, getStrings, type Locale } from '../lib/i18n/client';
import { QUIZ_QUESTIONS, resolveQuiz, unansweredQuestionIds, type QuizAnswers } from '../lib/quiz';
import { reloadIfStale, useLazy } from '../lib/lazy';
import { metricsFromQuiz } from '../lib/metrics';
import {
  clearResult,
  getResultSnapshot,
  getServerResultSnapshot,
  readResult,
  saveResult,
  subscribeResult,
} from '../lib/result-storage';
import type { SeasonId } from '../lib/seasons-data';
import { track } from '../lib/analytics';
import { AnalysisProgress } from './AnalysisProgress';
import { lazyResultView, ResultView } from './lazy-parts';
import { SavedReportLink } from './SavedReportLink';

function reportAnonymously(season: SeasonId, locale: Locale) {
  track('core_action_completed', {
    tool: 'quiz',
    ok: true,
    season,
    ...(locale !== 'en' ? { locale } : {}),
  });
  void fetch('/api/analysis', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ season, source: 'quiz' }),
    keepalive: true,
  }).catch(() => {
    /* optional */
  });
}

export function Quiz({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const t = getStrings(locale).quiz;
  const [step, setStep] = useState(0);
  const [working, setWorking] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [warning, setWarning] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const mountedRef = useRef(false);

  const snapshot = useSyncExternalStore(subscribeResult, getResultSnapshot, getServerResultSnapshot);
  const stored = useMemo(() => readResult(snapshot), [snapshot]);
  const saved = stored?.source === 'quiz' ? stored : null;
  const hasSaved = Boolean(saved);
  const resultReady = useLazy(lazyResultView, working || hasSaved);
  const shown = resultReady ? saved : null;

  useEffect(() => {
    // The first question arrives with the page, and nobody has asked for it yet.
    const firstRun = !mountedRef.current;
    mountedRef.current = true;
    if (firstRun || hasSaved) return;
    // Each question is a new screen, so the question itself has to be the thing
    // in view — without the browser scrolling to wherever the old one sat.
    const node = headingRef.current;
    node?.focus({ preventScroll: true });
    node?.scrollIntoView?.({ block: 'nearest' });
  }, [step, hasSaved]);

  useEffect(() => {
    if (!shown) return;
    const node = resultRef.current;
    node?.focus({ preventScroll: true });
    node?.scrollIntoView?.({ block: 'start' });
  }, [shown]);

  const submit = useCallback(
    (finalAnswers: QuizAnswers) => {
      if (unansweredQuestionIds(finalAnswers).length > 0) {
        setWarning(t.chooseOneWarning);
        return;
      }
      setWorking(true);
    },
    [t.chooseOneWarning],
  );

  /** Held until the stages on screen finish, so the answer is not thrown at you. */
  const reveal = useCallback(
    (finalAnswers: QuizAnswers) => {
      const show = () => {
        setWorking(false);
        const result = resolveQuiz(finalAnswers);
        saveResult({
          season: result.season,
          undertone: result.undertone,
          confidence: result.confidence,
          source: 'quiz',
          metrics: metricsFromQuiz(result.score),
        });
        reportAnonymously(result.season, locale);
      };
      lazyResultView.load().then(show, () => {
        // The result is saved, so a fresh page opens on it.
        show();
        reloadIfStale();
      });
    },
    [locale],
  );

  const restart = useCallback(() => {
    clearResult();
    setWorking(false);
    setAnswers({});
    setStep(0);
    setWarning(null);
  }, []);

  if (working) {
    return (
      <div className="quiz panel stack">
        <AnalysisProgress steps={t.stages} onComplete={() => reveal(answers)} />
      </div>
    );
  }

  if (shown) {
    return (
      <div className="quiz quiz--result" ref={resultRef} tabIndex={-1} aria-label={t.resultAriaLabel}>
        <SavedReportLink locale={locale} />
        <ResultView
          season={shown.season}
          undertone={shown.undertone}
          source="quiz"
          confidence={shown.confidence}
          metrics={shown.metrics}
          onRestart={restart}
          restartLabel={t.restartLabel}
          locale={locale}
        />
      </div>
    );
  }

  const question = QUIZ_QUESTIONS[step]!;
  const qText = t.questions[question.id];
  const isLast = step === QUIZ_QUESTIONS.length - 1;
  const chosen = answers[question.id];
  const progress = Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100);

  const next = () => {
    if (!chosen) {
      setWarning(t.chooseOneWarning);
      return;
    }
    setWarning(null);
    if (step === 0) track('core_action_started', { tool: 'quiz', ...(locale !== 'en' ? { locale } : {}) });
    if (isLast) {
      submit(answers);
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <div className="quiz panel stack">
      <p className="quiz__progress">
        {t.questionProgress(step + 1, QUIZ_QUESTIONS.length)}
        <span className="quiz__bar" aria-hidden="true">
          <span className="quiz__bar-fill" style={{ width: `${progress}%` }} />
        </span>
      </p>

      <fieldset className="quiz__field">
        <legend>
          <h2 className="quiz__question" tabIndex={-1} ref={headingRef}>
            {qText?.question ?? question.question}
          </h2>
        </legend>
        {(qText?.help ?? question.help) ? <p className="note">{qText?.help ?? question.help}</p> : null}

        <div className="quiz__options">
          {question.options.map((option) => (
            <label
              key={option.id}
              className={chosen === option.id ? 'quiz__option quiz__option--on' : 'quiz__option'}
            >
              <input
                type="radio"
                name={question.id}
                value={option.id}
                checked={chosen === option.id}
                onChange={() => {
                  setWarning(null);
                  setAnswers((prev) => ({ ...prev, [question.id]: option.id }));
                }}
              />
              <span>{qText?.options[option.id] ?? option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {warning ? (
        <p className="error" role="alert">
          {warning}
        </p>
      ) : null}

      <div className="cluster">
        <button type="button" className="btn btn--primary" onClick={next}>
          {isLast ? t.showColors : t.nextQuestion}
        </button>
        {step > 0 ? (
          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => {
              setWarning(null);
              setStep((s) => s - 1);
            }}
          >
            {t.goBack}
          </button>
        ) : null}
        <button type="button" className="btn btn--quiet" onClick={restart}>
          {t.startOver}
        </button>
      </div>
    </div>
  );
}
