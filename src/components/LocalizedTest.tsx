import { useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { getStrings, type Locale } from '../lib/i18n/client';
import { useLazy } from '../lib/lazy';
import {
  getResultSnapshot,
  getServerResultSnapshot,
  readResult,
  subscribeResult,
} from '../lib/result-storage';
import { Analyzer } from './Analyzer';
import { lazyQuiz, Quiz } from './lazy-parts';

type Mode = 'photo' | 'quiz';

const MODES: Mode[] = ['photo', 'quiz'];

interface Props {
  locale: Locale;
}

/**
 * Combined photo + quiz entry for localized landing pages, so both free routes
 * are reachable immediately in the hero without scrolling past long copy.
 */
export function LocalizedTest({ locale }: Props) {
  const t = getStrings(locale);
  const [mode, setMode] = useState<Mode>('photo');
  const baseId = useId();
  const tabRefs = useRef<Record<Mode, HTMLButtonElement | null>>({ photo: null, quiz: null });

  const snapshot = useSyncExternalStore(subscribeResult, getResultSnapshot, getServerResultSnapshot);
  const stored = useMemo(() => readResult(snapshot), [snapshot]);

  // If a result is already saved in this tab, show the matching route so a
  // refresh lands back on the result rather than hiding it on the other tab.
  const wantedMode = stored ? stored.source : mode;
  const quizReady = useLazy(lazyQuiz, wantedMode === 'quiz');
  const activeMode = quizReady ? wantedMode : 'photo';
  const hasResult = Boolean(stored);

  /** Focus goes with the choice, so it is never left on a control that has gone. */
  const choose = (next: Mode) => {
    setMode(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="localized-test stack">
      {!hasResult ? (
        <div
          className="tabs localized-test__tabs"
          role="tablist"
          tabIndex={-1}
          aria-label={t.tabs.ariaLabel}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
              e.preventDefault();
              choose(wantedMode === 'photo' ? 'quiz' : 'photo');
            } else if (e.key === 'Home') {
              e.preventDefault();
              choose('photo');
            } else if (e.key === 'End') {
              e.preventDefault();
              choose('quiz');
            }
          }}
        >
          {MODES.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${id}`}
              className="tab"
              aria-selected={activeMode === id}
              aria-controls={activeMode === id ? `${baseId}-panel-${id}` : undefined}
              tabIndex={activeMode === id ? 0 : -1}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              onClick={() => setMode(id)}
            >
              {id === 'photo' ? t.tabs.photoTab : t.tabs.quizTab}
            </button>
          ))}
        </div>
      ) : null}

      {/* Always the same element, so the test inside keeps its state when the
          tabs go; it is only a tab panel while there are tabs to name it. */}
      <div
        id={`${baseId}-panel-${activeMode}`}
        role={hasResult ? undefined : 'tabpanel'}
        aria-labelledby={hasResult ? undefined : `${baseId}-tab-${activeMode}`}
      >
        {activeMode === 'quiz' ? (
          <Quiz locale={locale} />
        ) : (
          <Analyzer locale={locale} onSwitchToQuiz={() => choose('quiz')} />
        )}
      </div>
    </div>
  );
}
