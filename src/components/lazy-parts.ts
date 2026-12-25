import { createElement, type ComponentProps } from 'react';
import { createLazy } from '../lib/lazy';

/** What the tools show or run only after a visitor starts them. */
export const lazyAnalysis = createLazy(() => import('../lib/analyze-image'));
export const lazyResultView = createLazy(() => import('./ResultView').then((module) => module.ResultView));
/** Comes with the result view, which a saved quiz result needs at once. */
export const lazyQuiz = createLazy(() =>
  Promise.all([import('./Quiz'), lazyResultView.load()]).then(([module]) => module.Quiz),
);

/** Stand-ins to render once `useLazy` says the part is here. */
export function ResultView(props: ComponentProps<typeof import('./ResultView').ResultView>) {
  const part = lazyResultView.get();
  return part ? createElement(part, props) : null;
}

export function Quiz(props: ComponentProps<typeof import('./Quiz').Quiz>) {
  const part = lazyQuiz.get();
  return part ? createElement(part, props) : null;
}
