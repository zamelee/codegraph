/**
 * The dead code list's arithmetic and its sentences (design spec §3.11).
 *
 * Pure functions over the `/api/deadcode` payload: no DOM, no fetch. The
 * screen's whole job is to be believed, and everything that decides whether it
 * should be lives here — the caveat that never goes away, the headline that
 * says how much of the index is behind the list, and the sentence that names
 * every reason a candidate was left off.
 *
 * The rule this file exists to enforce: **the list and its caveats are one
 * thing.** A screen that draws the rows and leaves the exclusions to a
 * collapsed panel is a screen that gets somebody to delete a route handler.
 */

import { t, tCount, type Locale } from './i18n';
import { kindWord } from './kinds';
import type {
  WireDeadCode,
  WireDeadCodeExclusion,
  WireDeadCodeGroup,
  WireDeadCodeRow,
} from './wire';

const EXCLUSION_KEYS: Record<
  WireDeadCodeExclusion['reason'],
  Parameters<typeof t>[1]
> = {
  tests: 'dead.exclusion.tests',
  generated: 'dead.exclusion.generated',
  exported: 'dead.exclusion.exported',
  exportsUnknown: 'dead.exclusion.exportsUnknown',
  declarations: 'dead.exclusion.declarations',
  decorated: 'dead.exclusion.decorated',
  overriding: 'dead.exclusion.overriding',
  hooks: 'dead.exclusion.hooks',
  implicit: 'dead.exclusion.implicit',
  vendored: 'dead.exclusion.vendored',
  testScope: 'dead.exclusion.testScope',
  markup: 'dead.exclusion.markup',
  unreachableFile: 'dead.exclusion.unreachableFile',
  unresolvedName: 'dead.exclusion.unresolvedName',
  ambiguousName: 'dead.exclusion.ambiguousName',
  mentioned: 'dead.exclusion.mentioned',
  unreadable: 'dead.exclusion.unreadable',
  nested: 'dead.exclusion.nested',
};

/**
 * The line that is always on screen, whatever the list says.
 *
 * Not a dismissible note and not a tooltip: the claim this screen makes is
 * "no static reference in the index", which is a strictly weaker claim than
 * "unused", and the difference is the whole risk of acting on it.
 */
export const DEAD_CODE_CAVEAT = t('en', 'dead.caveat');

/** Localized caveat, for a surface that switches language without reloading. */
export function deadCodeCaveat(locale: Locale = 'en'): string {
  return t(locale, 'dead.caveat');
}

/** The one-line summary above the list. */
export function deadCodeHeadline(payload: WireDeadCode | null, locale: Locale = 'en'): string {
  if (!payload) return '';
  const { rows } = payload;
  if (rows.total === 0) return t(locale, 'dead.nothing');
  const lines = payload.groups.reduce((sum, group) => sum + group.lines, 0);
  return t(locale, rows.truncated ? 'dead.headlineTruncated' : 'dead.headlineFull', {
    shown: rows.shown,
    total: rows.total,
    symbols: tCount(
      locale,
      'count.symbols.one',
      'count.symbols.many',
      rows.truncated ? rows.shown : rows.total,
      { count: rows.truncated ? rows.shown : rows.total }
    ),
    files: tCount(locale, 'count.files.one', 'count.files.many', payload.groups.length, {
      count: payload.groups.length,
    }),
    lines: tCount(locale, 'count.lines.one', 'count.lines.many', lines, { count: lines }),
  });
}

/**
 * "2 478 of 2 498 candidates were left off" — the number that gives the list
 * its scale.
 *
 * Twenty rows drawn from twenty candidates and twenty drawn from two and a half
 * thousand are different screens, and only this sentence tells them apart.
 */
export function deadCodeScale(payload: WireDeadCode | null, locale: Locale = 'en'): string {
  if (!payload || payload.candidates === 0) return '';
  return t(locale, 'dead.scale', {
    candidates: payload.candidates.toLocaleString(),
    excluded: payload.excludedTotal.toLocaleString(),
  });
}

/** Each exclusion as "N <reason>", biggest first — the sentence under the list. */
export function exclusionPhrases(
  payload: WireDeadCode | null,
  locale: Locale = 'en'
): string[] {
  if (!payload) return [];
  return payload.excluded.map((entry) => {
    const key = EXCLUSION_KEYS[entry.reason];
    return key
      ? t(locale, key, { count: entry.count.toLocaleString() })
      : `${entry.count.toLocaleString()} ${entry.label}`;
  });
}

/** The row's second line: what it is, and what deleting it would remove. */
export function deadCodeRowMeta(row: WireDeadCodeRow, locale: Locale = 'en'): string {
  const parts = [
    kindWord(row.kind, locale),
    tCount(locale, 'count.lines.one', 'count.lines.many', row.lines, { count: row.lines }),
  ];
  if (row.members.total > 0) {
    parts.push(
      t(
        locale,
        row.members.total === 1
          ? 'dead.unreachableMembers.one'
          : 'dead.unreachableMembers.many',
        { count: row.members.total }
      )
    );
  }
  return parts.join(' · ');
}

/** The group header's right-hand count. */
export function groupMeta(group: WireDeadCodeGroup, locale: Locale = 'en'): string {
  const parts = [
    tCount(locale, 'count.symbols.one', 'count.symbols.many', group.rows.length, {
      count: group.rows.length,
    }),
    tCount(locale, 'count.lines.one', 'count.lines.many', group.lines, { count: group.lines }),
  ];
  if (group.generated) parts.push(t(locale, 'dead.generated'));
  return parts.join(' · ');
}

/**
 * What the screen says when the list is empty.
 *
 * An empty list is a real answer and never an error — but "nothing found" and
 * "nothing survived the filters" are different answers, and the second one
 * points at the toggle that would widen it.
 */
export function emptyMessage(payload: WireDeadCode, locale: Locale = 'en'): string {
  if (payload.candidates === 0) {
    return t(locale, 'dead.emptyReferenced');
  }
  if (payload.includeExported) {
    return t(locale, 'dead.emptyAllExported', {
      count: payload.candidates.toLocaleString(),
    });
  }
  return t(locale, 'dead.emptyExcluded', {
    count: payload.candidates.toLocaleString(),
  });
}
