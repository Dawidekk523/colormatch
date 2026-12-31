import { useSyncExternalStore } from 'react';
import { DEFAULT_LOCALE, getStrings, type Locale } from '../lib/i18n/client';
import { getSavedReport, getServerSavedReport, reportPath, subscribeSavedReport } from '../lib/saved-report';

/** Back to the last report bought in this browser; nothing at all for everyone else. */
export function SavedReportLink({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const token = useSyncExternalStore(subscribeSavedReport, getSavedReport, getServerSavedReport);
  if (!token) return null;
  return (
    <p className="saved-report">
      <a href={reportPath(token)}>{getStrings(locale).analyzer.openSavedReport}</a>
    </p>
  );
}
