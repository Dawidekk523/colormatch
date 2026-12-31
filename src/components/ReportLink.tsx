import { useEffect, useRef, useState } from 'react';
import { reportPath } from '../lib/saved-report';

type Copy = 'idle' | 'copied' | 'failed';

/** Phones have a share sheet worth opening; on a computer copying is quicker. */
const canShare = () =>
  typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches;

/**
 * Copies or shares the link to a report. Only shown once the server has
 * answered, so it never renders on the server.
 */
export function ReportLink({ token }: { token: string }) {
  const [copy, setCopy] = useState<Copy>('idle');
  const timer = useRef<number | undefined>(undefined);
  const link = `${window.location.origin}${reportPath(token)}`;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyLink = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(link);
      setCopy('copied');
      timer.current = window.setTimeout(() => setCopy('idle'), 3000);
    } catch {
      setCopy('failed');
    }
  };

  const shareLink = async () => {
    try {
      await navigator.share({ title: 'My color report', url: link });
    } catch (err) {
      // Closing the share sheet is a choice, not a failure.
      if ((err as Error)?.name !== 'AbortError') await copyLink();
    }
  };

  return (
    <div className="stack">
      <div className="cluster">
        <button type="button" className="btn btn--secondary btn--small" onClick={() => void copyLink()}>
          {copy === 'copied' ? 'Link copied' : 'Copy link'}
        </button>
        {canShare() ? (
          <button type="button" className="btn btn--quiet btn--small" onClick={() => void shareLink()}>
            Share link
          </button>
        ) : null}
        <span className="visually-hidden" role="status">
          {copy === 'copied' ? 'Link copied' : ''}
        </span>
      </div>
      {copy === 'failed' ? (
        <div className="report-link__manual">
          <label htmlFor="report-link">Copying was blocked. Select the link and copy it yourself:</label>
          <input id="report-link" type="text" readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
        </div>
      ) : null}
    </div>
  );
}
