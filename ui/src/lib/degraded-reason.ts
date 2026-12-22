/**
 * Localized wording for the live watcher's four built-in degrade reasons.
 *
 * The server keeps the raw sentence as a compatibility fallback for older
 * clients and for reasons it does not classify. A translated sync-failure
 * sentence is returned only when the structured count and error are present.
 */

import { t, type Locale } from './i18n';

export type DegradedCode =
  | 'watch-exhausted'
  | 'root-gone'
  | 'lock-held'
  | 'sync-failed';

export interface DegradedReasonFields {
  reason: string | null;
  code?: DegradedCode | null;
  params?: Record<string, string | number> | null;
}

export function degradedReasonText(
  fields: DegradedReasonFields,
  locale: Locale = 'en'
): string | null {
  if (locale === 'en' || fields.reason === null) return fields.reason;

  switch (fields.code) {
    case 'watch-exhausted':
      return t(locale, 'topbar.degraded.watchExhausted');
    case 'root-gone':
      return t(locale, 'topbar.degraded.rootGone');
    case 'lock-held':
      return t(locale, 'topbar.degraded.lockHeld');
    case 'sync-failed': {
      const count = fields.params?.count;
      const error = fields.params?.error;
      return typeof count === 'number' && typeof error === 'string'
        ? t(locale, 'topbar.degraded.syncFailed', { count, error })
        : fields.reason;
    }
    default:
      return fields.reason;
  }
}
