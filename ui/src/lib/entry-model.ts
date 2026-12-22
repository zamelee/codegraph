/**
 * What the entry-points panel decides, without a browser.
 *
 * `/api/entrypoints` answers four questions about where a project starts —
 * routes, files that run something, tests, hubs — as four flat ranked lists.
 * The panel draws them as file groups, because the first thing a reader wants
 * from twenty routes is *which router registers them*, and from twelve
 * executable files *which directory they live in*. That regrouping is the whole
 * of this module: it is presentation, it needs no round-trip, and it is a pure
 * function so it can be tested without a DOM.
 *
 * Two rules it keeps:
 *
 * - **A row that cannot be opened is not offered as if it could.** A route
 *   whose handler never resolved to a node still appears — "this URL exists and
 *   we could not place it" is true and worth saying — but it carries no target
 *   and the panel draws it as text.
 * - **A row only offers a flow if it names a callable symbol.** `/api/flow`
 *   searches the graph by NAME, and a file has no name the path finder can
 *   look up, so a "start a flow here" affordance on a file row would be a
 *   button that always fails.
 *
 * Tested in `__tests__/ui-entry-model.test.ts`.
 */

import type {
  WireEntryFile,
  WireEntryHub,
  WireEntryPoints,
  WireEntryRoute,
  WireEntryTest,
  WireList,
} from './api';
import { t, tCountUnit, type Locale } from './i18n';
import { basename } from './symbol-model';

/* ---------------------------------------------------------------- shapes -- */

/** Where a row goes when it is clicked. */
export type EntryTarget =
  | { type: 'symbol'; id: string; name: string; kind: string }
  | { type: 'file'; path: string }
  | null;

export interface EntryRow {
  /** Stable across refetches — the panel keys on it. */
  id: string;
  /** The row's own name column: a URL, a basename, a symbol name. */
  name: string;
  /** The verb, drawn ahead of the name in the same mono. Routes only. */
  method: string | null;
  /** One line under the name: handler + `file:line`, counts, what it reaches. */
  meta: string;
  /** Glyph kind — a NodeKind string, or 'route'. */
  kind: string;
  target: EntryTarget;
  /**
   * The symbol name a flow would start from, when this row names one.
   * Null on file rows: the path finder looks symbols up by name.
   */
  flowFrom: string | null;
  /** Hover text: the fuller truth the row had to shorten. */
  title: string;
}

export interface EntryGroup {
  /** The file or directory the rows share. */
  path: string;
  /** The file to open when the group heading is clicked, when there is one. */
  file: string | null;
  rows: EntryRow[];
}

export interface EntrySection {
  id: 'routes' | 'files' | 'tests' | 'hubs';
  title: string;
  /** The header's right-hand meta: counts, and the framework when detected. */
  meta: string;
  /** A sentence saying what the section is derived from. */
  note: string;
  groups: EntryGroup[];
  /** Rows drawn, and the real total behind them. */
  shown: number;
  total: number;
  /** `total` is a lower bound the server could not tighten. */
  floor: boolean;
}

export interface EntryPanel {
  sections: EntrySection[];
  /** Every row, in the order the sections draw them. */
  rows: EntryRow[];
  /** Nothing to show, and why. Null when there is something. */
  empty: string | null;
}

/* -------------------------------------------------------------- grouping -- */

/** `src/bin/codegraph.ts` -> `src/bin`; a root file -> `project root`. */
export function directoryOf(path: string, locale: Locale = 'en'): string {
  const cut = path.lastIndexOf('/');
  return cut < 0 ? t(locale, 'common.projectRoot') : path.slice(0, cut);
}

/**
 * Fold rows into groups, first-seen order.
 *
 * First-seen rather than alphabetical, so the ranking the server computed is
 * still visible: the busiest router file, or the directory holding the highest
 * ranked executable, leads the section.
 */
export function groupRows(
  placed: ReadonlyArray<{ row: EntryRow; path: string; file: string | null }>
): EntryGroup[] {
  const groups: EntryGroup[] = [];
  const byPath = new Map<string, EntryGroup>();
  for (const { row, path, file } of placed) {
    let group = byPath.get(path);
    if (!group) {
      group = { path, file, rows: [] };
      byPath.set(path, group);
      groups.push(group);
    }
    group.rows.push(row);
  }
  return groups;
}

/* ------------------------------------------------------------------ rows -- */

export function routeRow(route: WireEntryRoute, locale: Locale = 'en'): EntryRow {
  const where = `${basename(route.file)}:${route.line}`;
  return {
    id: `route:${route.routeId}`,
    name: route.path,
    method: route.method,
    kind: 'route',
    // The handler is the answer to "what serves this URL", so it leads the
    // meta line; the file only says where to find it.
    meta: route.handlerId
      ? `${route.handler} · ${where}`
      : `${route.handler} · ${t(locale, 'entry.notInIndex')}`,
    target: route.handlerId
      ? { type: 'symbol', id: route.handlerId, name: route.handler, kind: route.handlerKind }
      : null,
    // An inline handler has no name of its own to draw a Flow from.
    flowFrom: route.handlerId && !route.inline ? route.handler : null,
    title: t(locale, 'entry.routeTitle', {
      url: route.url,
      handler: route.handler,
      file: route.file,
      line: route.line,
      routeFile: route.routeFile,
      routeLine: route.routeLine,
    }),
  };
}

export function fileRow(file: WireEntryFile, locale: Locale = 'en'): EntryRow {
  return {
    id: `file:${file.file}`,
    name: basename(file.file),
    method: null,
    kind: 'file',
    meta: `${t(locale, 'entry.fileMeta', {
      calls: tCountUnit(locale, 'calls', file.calls),
      reaches: tCountUnit(locale, 'files', file.reaches),
    })}${
      file.dependents === 0 ? t(locale, 'entry.nothingImportsSuffix') : ''
    }`,
    target: { type: 'file', path: file.file },
    flowFrom: null,
    title: file.file,
  };
}

export function testRow(test: WireEntryTest, locale: Locale = 'en'): EntryRow {
  return {
    id: `test:${test.file}`,
    name: basename(test.file),
    method: null,
    kind: 'file',
    meta: t(locale, 'entry.testMeta', {
      reaches: tCountUnit(locale, 'files', test.reaches),
      refs: tCountUnit(locale, 'references', test.refs),
    }),
    target: { type: 'file', path: test.file },
    flowFrom: null,
    title: test.file,
  };
}

export function hubRow(hub: WireEntryHub, locale: Locale = 'en'): EntryRow {
  return {
    id: `hub:${hub.id}`,
    name: hub.name,
    method: null,
    kind: hub.kind,
    meta: `${tCountUnit(locale, 'dependents', hub.dependents)} · ${basename(hub.file)}:${hub.line}`,
    target: { type: 'symbol', id: hub.id, name: hub.name, kind: hub.kind },
    flowFrom: hub.name,
    title: `${hub.qualifiedName} — ${hub.file}:${hub.line}`,
  };
}

/* ----------------------------------------------------------------- panel -- */

/** "42 of 208" when the list was cut, "42" when it was not. */
function countMeta(
  list: { shown: number; total: number },
  floor: boolean,
  locale: Locale = 'en'
): string {
  if (list.shown >= list.total) return `${list.shown}`;
  return t(locale, floor ? 'entry.countOfAtLeast' : 'entry.countOf', {
    shown: list.shown,
    total: list.total,
  });
}

/**
 * "gin", "express and spring" — the frameworks behind a route list.
 *
 * Named because a route list is a claim about a framework's conventions; a
 * reader who knows the app is Gin and sees "spring" learns something useful
 * about the index rather than being quietly misled by it.
 */
export function frameworkPhrase(
  frameworks: readonly string[],
  locale: Locale = 'en'
): string {
  if (frameworks.length === 0) return '';
  if (frameworks.length === 1) return frameworks[0] as string;
  const sep = t(locale, 'entry.frameworkJoinSep');
  const last = t(locale, 'entry.frameworkJoinLast');
  if (frameworks.length === 2) return `${frameworks[0]}${last}${frameworks[1]}`;
  return `${frameworks.slice(0, -1).join(sep)}${last}${frameworks[frameworks.length - 1]}`;
}

function section(
  id: EntrySection['id'],
  title: string,
  note: string,
  list: WireList<unknown>,
  groups: EntryGroup[],
  floor: boolean,
  locale: Locale,
  extraMeta = ''
): EntrySection {
  const counts = countMeta(list, floor, locale);
  return {
    id,
    title,
    meta: extraMeta ? `${counts} · ${extraMeta}` : counts,
    note,
    groups,
    shown: list.shown,
    total: list.total,
    floor,
  };
}

export function buildEntryPanel(
  entries: WireEntryPoints | null,
  locale: Locale = 'en'
): EntryPanel {
  if (!entries) return { sections: [], rows: [], empty: null };
  const sections: EntrySection[] = [];

  // A project with fewer than three resolvable routes is not a routed app, and
  // the engine says so rather than half-answering. No Routes heading at all in
  // that case — an empty box under a heading reads as a failure, and this is
  // the ordinary shape of a library.
  if (entries.routes.routed && entries.routes.items.items.length > 0) {
    sections.push(
      section(
        'routes',
        t(locale, 'entry.section.routes'),
        entries.routes.items.items.every((r) => !r.method)
          ? t(locale, 'entry.section.routesScreenNote')
          : t(locale, 'entry.section.routesRequestNote'),
        entries.routes.items,
        groupRows(
          entries.routes.items.items.map((route) => ({
            row: routeRow(route, locale),
            // Grouped by where the URL is REGISTERED, not by where it is
            // served: a router file is the shape a reader already has in mind,
            // and handlers scatter across a package.
            path: route.routeFile,
            file: route.routeFile,
          }))
        ),
        false,
        locale,
        frameworkPhrase(entries.frameworks, locale)
      )
    );
  }

  if (entries.files.items.length > 0) {
    sections.push(
      section(
        'files',
        t(locale, 'entry.section.files'),
        t(locale, 'entry.section.filesNote'),
        entries.files,
        groupRows(
          entries.files.items.map((file) => ({
            row: fileRow(file, locale),
            path: directoryOf(file.file, locale),
            file: null,
          }))
        ),
        true,
        locale
      )
    );
  }

  if (entries.tests.items.length > 0) {
    sections.push(
      section(
        'tests',
        t(locale, 'entry.section.tests'),
        t(locale, 'entry.section.testsNote'),
        entries.tests,
        groupRows(
          entries.tests.items.map((test) => ({
            row: testRow(test, locale),
            path: directoryOf(test.file, locale),
            file: null,
          }))
        ),
        false,
        locale
      )
    );
  }

  if (entries.hubs.items.length > 0) {
    sections.push(
      section(
        'hubs',
        t(locale, 'entry.section.hubs'),
        t(locale, 'entry.section.hubsNote'),
        entries.hubs,
        groupRows(
          entries.hubs.items.map((hub) => ({
            row: hubRow(hub, locale),
            path: hub.file,
            file: hub.file,
          }))
        ),
        true,
        locale
      )
    );
  }

  return {
    sections,
    rows: sections.flatMap((s) => s.groups.flatMap((g) => g.rows)),
    empty:
      sections.length === 0
        ? t(locale, 'entry.empty')
        : null,
  };
}

/* --------------------------------------------------------------- palette -- */

/** Entry-point rows the palette shows under a typed query, ranked and capped. */
export interface EntryMatch {
  row: EntryRow;
  /** Which list it came from, for the row's location column. */
  origin: 'route' | 'file' | 'test' | 'hub';
}

/**
 * Entry points that mention what was typed.
 *
 * The palette already searches the graph, and route nodes, files and symbols
 * all come back from that search — so what this adds is not the row but its
 * CONTEXT: a `/api/search` hit on `POST /v1/payroll/cycles/{cycleID}/run` is a
 * route node with no handler attached, and this one carries the handler, its
 * file and line, and a target that opens the code rather than the URL.
 *
 * Matching is a plain case-insensitive substring over the text the row draws.
 * Anything cleverer would rank differently from the search above it, and two
 * different rankings of the same words in one panel is how a palette stops
 * being predictable.
 */
export function matchEntries(
  entries: WireEntryPoints | null,
  query: string,
  limit: number,
  locale: Locale = 'en'
): EntryMatch[] {
  const needle = query.trim().toLowerCase();
  if (!entries || needle === '') return [];

  const pools: Array<[EntryMatch['origin'], EntryRow[]]> = [
    [
      'route',
      entries.routes.routed
        ? entries.routes.items.items.map((route) => routeRow(route, locale))
        : [],
    ],
    ['file', entries.files.items.map((file) => fileRow(file, locale))],
    ['test', entries.tests.items.map((test) => testRow(test, locale))],
    ['hub', entries.hubs.items.map((hub) => hubRow(hub, locale))],
  ];

  const matches: EntryMatch[] = [];
  for (const [origin, rows] of pools) {
    for (const row of rows) {
      if (matches.length >= limit) return matches;
      const haystack = `${row.method ?? ''} ${row.name} ${row.meta} ${row.title}`.toLowerCase();
      if (haystack.includes(needle)) matches.push({ row, origin });
    }
  }
  return matches;
}

/** The location column for a palette entry row — where it came from. */
export function originLabel(
  origin: EntryMatch['origin'],
  locale: Locale = 'en'
): string {
  switch (origin) {
    case 'route':
      return t(locale, 'entry.originRoute');
    case 'file':
      return t(locale, 'entry.originFile');
    case 'test':
      return t(locale, 'entry.originTest');
    case 'hub':
      return t(locale, 'entry.originHub');
  }
}

/* ------------------------------------------------------------------ flow -- */

/**
 * The href a flow between two named symbols opens at, or null when the pair is
 * not a question. Same name twice has no path to draw, and `/api/flow` refuses
 * it — better to disable the button than to navigate into a 400.
 */
export function flowPair(from: string, to: string): { from: string; to: string } | null {
  const a = from.trim();
  const b = to.trim();
  if (!a || !b || a.toLowerCase() === b.toLowerCase()) return null;
  return { from: a, to: b };
}
