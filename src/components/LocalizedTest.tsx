import { useMemo, useState, useSyncExternalStore } from 'react';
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

interface Props {
  locale: Locale;
}

/**
 * Combined photo + quiz entry for localized landing pages, so both free routes
 * are reachable immediately in the hero without scrolling past long copy.
 */
export function LocalizedTest({ locale }: Props) {
  const t = getStrings(locale);
  const [mode, setMode] = useState<'photo' | 'quiz'>('photo');

  const snapshot = useSyncExternalStore(subscribeResult, getResultSnapshot, getServerResultSnapshot);
  const stored = useMemo(() => readResult(snapshot), [snapshot]);

  // If a result is already saved in this tab, show the matching route so a
  // refresh lands back on the result rather than hiding it on the other tab.
  const wantedMode = stored ? stored.source : mode;
  const quizReady = useLazy(lazyQuiz, wantedMode === 'quiz');
  const activeMode = quizReady ? wantedMode : 'photo';
  const hasResult = Boolean(stored);

  return (
    <div className="localized-test stack">
      {!hasResult ? (
        <div className="tabs localized-test__tabs" role="tablist" aria-label={t.tabs.ariaLabel}>
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={activeMode === 'photo'}
            onClick={() => setMode('photo')}
          >
            {t.tabs.photoTab}
          </button>
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={activeMode === 'quiz'}
            onClick={() => setMode('quiz')}
          >
            {t.tabs.quizTab}
          </button>
        </div>
      ) : null}

      {activeMode === 'quiz' ? (
        <Quiz locale={locale} />
      ) : (
        <Analyzer locale={locale} onSwitchToQuiz={() => setMode('quiz')} />
      )}
    </div>
  );
}
