/**
 * Localized wording for the server's stable source-refusal ids.
 *
 * The raw English reason stays on the wire for older viewers and for any
 * sentence this table cannot rebuild. A flow card has a shorter built-in copy
 * for its two source-specific cases, so the surface is part of the lookup.
 */

import { t, type Locale } from './i18n';
import type { SourceReasonCode } from './wire';

export type SourceReasonSurface = 'source' | 'flow-card';

export function sourceReasonText(
  reason: string | undefined | null,
  reasonCode: SourceReasonCode | undefined | null,
  locale: Locale = 'en',
  surface: SourceReasonSurface = 'source'
): string | null {
  if (locale === 'en') return reason ?? null;

  if (surface === 'flow-card') {
    if (reasonCode === 'drift' || reasonCode === 'drift-current') {
      return t(locale, 'flow.card.drift');
    }
    if (reasonCode === 'unreadable' || reasonCode === 'missing-on-disk') {
      return t(locale, 'flow.card.unreadable');
    }
  }

  switch (reasonCode) {
    case 'too-large':
      return t(locale, 'source.tooLarge');
    case 'drift':
      return t(locale, 'source.drift');
    case 'unreadable':
      return t(locale, 'source.unreadable');
    case 'missing-on-disk':
      return t(locale, 'source.missingOnDisk');
    case 'drift-omitted':
      return t(locale, 'source.driftOmitted');
    case 'drift-current':
      return t(locale, 'source.driftCurrent');
    case 'drift-current-empty':
      return t(locale, 'source.driftCurrentEmpty');
    default:
      return reason ?? null;
  }
}
