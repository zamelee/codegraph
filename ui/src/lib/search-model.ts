/**
 * What the search palette decides, without a browser.
 *
 * The panel under the input is a flat keyboard list drawn as groups: ↑/↓ walk
 * every row in ranked order, and the group headers are captions on top of that
 * order rather than a second axis to navigate. So the model here is one
 * function — {@link buildPalette} — that turns whatever the palette has (a
 * search answer, two of them for a flow question, or the entry points it shows
 * when the box is empty) into `sections` for rendering and `items` for the
 * keyboard, with `items` being exactly the concatenation of the sections' rows.
 *
 * Tested in `__tests__/ui-search-model.test.ts`.
 */

import type {
  WireEntryPoints,
  WireNodeRef,
  WireSearch,
  WireSearchResult,
} from './api';
import { matchEntries, originLabel, type EntryRow } from './entry-model';
import { t, tCountUnit, type Locale } from './i18n';
import { kindWord } from './kinds';
import { basename } from './symbol-model';

/* ------------------------------------------------------------ flow query -- */

export interface FlowQuery {
  from: string;
  to: string;
}

/**
 * "how does X reach Y", "X -> Y", "X → Y".
 *
 * The parse drives two things: the palette's first row, which opens the Flow
 * strip for exactly this pair, and the search underneath it, which looks up
 * both endpoints rather than searching the whole sentence (which matches
 * nothing). Both are useful — the flow answers the question, the endpoints let
 * a reader who spelled a name wrong see what they actually named.
 */
const FLOW_SENTENCE =
  /^\s*(?:how\s+(?:does|do|would|can)\s+)?([\w$.]+)\s+(?:reach|reaches|call|calls|hit|hits|get\s+to|end\s+up\s+(?:in|at))\s+([\w$.]+)\s*\??\s*$/i;
const FLOW_ARROW = /^\s*([\w$.]+)\s*(?:->|→|=>)\s*([\w$.]+)\s*\??\s*$/;
const FLOW_ZH_PREFIX =
  /^\s*如何从\s*([\w$.]+)\s*(?:到达|调用到|走到)\s*([\w$.]+)\s*[？?]?\s*$/;
const FLOW_ZH_SUBJECT =
  /^\s*([\w$.]+)\s*如何\s*(?:到达|调用到|走到)\s*([\w$.]+)\s*[？?]?\s*$/;

/** The last dotted segment: `Service.load` asks about `load`. */
function lastSegment(name: string): string {
  const cut = name.lastIndexOf('.');
  return cut < 0 ? name : name.slice(cut + 1);
}

export function parseFlowQuery(query: string): FlowQuery | null {
  const match =
    FLOW_SENTENCE.exec(query) ??
    FLOW_ARROW.exec(query) ??
    FLOW_ZH_PREFIX.exec(query) ??
    FLOW_ZH_SUBJECT.exec(query);
  if (!match) return null;
  const from = lastSegment(match[1] as string);
  const to = lastSegment(match[2] as string);
  if (!from || !to || from === to) return null;
  return { from, to };
}

/* ----------------------------------------------------------------- rows -- */

export type PaletteItem =
  | { type: 'symbol'; id: string; node: WireNodeRef; name: string; meta: string; location: string }
  | { type: 'route'; id: string; url: string; handler: string; location: string; nodeId: string | null }
  | { type: 'flow'; id: string; from: string; to: string; name: string; meta: string; location: string }
  /**
   * An entry point that mentions what was typed. It carries the panel's own
   * row, so a route here names its HANDLER — which is the thing a `/api/search`
   * hit on the same URL cannot do.
   */
  | { type: 'entry'; id: string; row: EntryRow; name: string; meta: string; location: string };

export interface PaletteSection {
  /** Sentence-case caption, e.g. "Methods", "Files that run something". */
  title: string;
  /** A second line under the caption, when the group needs explaining. */
  note?: string;
  items: PaletteItem[];
}

export interface Palette {
  sections: PaletteSection[];
  /** Every row, in the order ↑/↓ walks them. */
  items: PaletteItem[];
  /** A sentence above the sections — the flow-question note, when there is one. */
  hint: string | null;
  /** Nothing to show, and why. Null when there is something. */
  empty: string | null;
}

/** Plural caption for a kind bucket: "Methods", "Type aliases", "Files". */
export function kindGroupTitle(kind: string, count: number, locale: Locale = 'en'): string {
  if (locale !== 'en') return kindWord(kind, locale);
  const word = kind.replace(/_/g, ' ');
  const many = word.endsWith('s') ? `${word}es` : `${word}s`;
  const title = count === 1 ? word : many;
  return title.charAt(0).toUpperCase() + title.slice(1);
}

/**
 * `tools.ts:412` — where the symbol is, short enough for the right column.
 *
 * A file's location is its DIRECTORY, because its name column is already the
 * basename: printing the path twice tells a reader nothing and pushes the row
 * past the panel's width on any deeply-nested file.
 */
export function locationOf(node: WireNodeRef, locale: Locale = 'en'): string {
  if (node.kind !== 'file') return `${basename(node.file)}:${node.line}`;
  const cut = node.file.lastIndexOf('/');
  return cut < 0 ? t(locale, 'common.projectRoot') : node.file.slice(0, cut);
}

function symbolItem(node: WireNodeRef, meta = '', locale: Locale = 'en'): PaletteItem {
  return {
    type: 'symbol',
    id: node.id,
    node,
    name: node.kind === 'file' ? basename(node.file) : node.name,
    meta: meta || signatureOf(node),
    location: locationOf(node, locale),
  };
}

/** The signature, trimmed to something that fits one row. */
function signatureOf(node: WireNodeRef): string {
  if (!node.signature) return '';
  const oneLine = node.signature.replace(/\s+/g, ' ').trim();
  return oneLine.length > 72 ? `${oneLine.slice(0, 71)}…` : oneLine;
}

/* --------------------------------------------------------------- search -- */

/**
 * Interleave two answers, keeping each one's rank.
 *
 * A flow question names two symbols and both matter equally, so taking the
 * first of each before the second of either is the only merge that does not
 * quietly rank one endpoint above the other. Duplicates (a symbol that matched
 * both halves) keep their earliest position.
 */
export function interleaveResults(
  a: readonly WireSearchResult[],
  b: readonly WireSearchResult[]
): WireSearchResult[] {
  const merged: WireSearchResult[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    for (const list of [a, b]) {
      const item = list[i];
      if (item && !seen.has(item.id)) {
        seen.add(item.id);
        merged.push(item);
      }
    }
  }
  return merged;
}

/**
 * Group results by kind, a group appearing where its best result did.
 *
 * The same rule the server uses, re-applied here because a flow question merges
 * two answers and the merged order is not the order either of them shipped.
 */
export function groupByKind(
  results: readonly WireSearchResult[],
  locale: Locale = 'en'
): PaletteSection[] {
  const sections: PaletteSection[] = [];
  const byKind = new Map<string, PaletteSection>();
  for (const result of results) {
    let section = byKind.get(result.kind);
    if (!section) {
      section = { title: '', items: [] };
      byKind.set(result.kind, section);
      sections.push(section);
    }
    section.items.push(symbolItem(result, '', locale));
  }
  for (const [kind, section] of byKind) {
    section.title = kindGroupTitle(kind, section.items.length, locale);
  }
  return sections;
}

export function buildSearchPalette(
  answers: readonly WireSearch[],
  flow: FlowQuery | null,
  entryOpts: { entries: WireEntryPoints | null; query: string; entryRows: number } | null = null,
  locale: Locale = 'en'
): Palette {
  const results =
    answers.length > 1
      ? interleaveResults(answers[0]?.results.items ?? [], answers[1]?.results.items ?? [])
      : answers[0]?.results.items ?? [];

  const sections = groupByKind(results, locale);
  // The flow row goes FIRST, so Enter opens the path: someone who typed
  // "how does X reach Y" asked for the path, not for a list of symbols.
  if (flow) {
    sections.unshift({
      title: t(locale, 'search.flowTitle'),
      note: t(locale, 'search.flowNote'),
      items: [
        {
          type: 'flow',
          id: `flow:${flow.from}:${flow.to}`,
          from: flow.from,
          to: flow.to,
          name: `${flow.from} → ${flow.to}`,
          meta: '',
          location: t(locale, 'search.flowReadAsFlow'),
        },
      ],
    });
  }
  // Entry points come LAST, under their own heading: they are context on rows
  // the search above may already have found, and putting context above matches
  // would push what was actually asked for off the panel. Rows whose target is
  // already in the results are dropped — the same symbol twice under two
  // headings makes the panel look like it is guessing.
  if (entryOpts) {
    const seen = new Set(results.map((result) => result.id));
    const matches = matchEntries(
      entryOpts.entries,
      entryOpts.query,
      entryOpts.entryRows,
      locale
    ).filter((match) => !(match.row.target?.type === 'symbol' && seen.has(match.row.target.id)));
    if (matches.length > 0) {
      sections.push({
        title: t(locale, 'search.entryPointsTitle'),
        note: t(locale, 'search.entryPointsNote'),
        items: matches.map(({ row, origin }) => ({
          type: 'entry' as const,
          id: `entry:${row.id}`,
          row,
          name: row.method ? `${row.method} ${row.name}` : row.name,
          meta: row.meta,
          location: originLabel(origin, locale),
        })),
      });
    }
  }

  const items = sections.flatMap((section) => section.items);

  const hint = flow
    ? t(locale, 'search.flowHint', { from: flow.from, to: flow.to })
    : null;

  return {
    sections,
    items,
    hint,
    empty: items.length === 0 ? t(locale, 'search.empty') : null,
  };
}

/* ---------------------------------------------------------- entry points -- */

/**
 * Where to start reading — the palette's resting state and the empty screen.
 *
 * The three sections say what they are derived from rather than asserting that
 * a file IS the entry point: "runs something at module level" is a fact about
 * the graph, "this is the main file" would be a guess.
 */
export function buildEntryPalette(
  entries: WireEntryPoints | null,
  opts: { perSection?: number; locale?: Locale } = {}
): Palette {
  if (!entries) return { sections: [], items: [], hint: null, empty: null };

  const locale = opts.locale ?? 'en';
  const cap = opts.perSection ?? Number.POSITIVE_INFINITY;
  const take = <T>(items: readonly T[]): T[] =>
    Number.isFinite(cap) ? items.slice(0, cap) : [...items];
  const sections: PaletteSection[] = [];

  if (entries.routes.routed && entries.routes.items.items.length > 0) {
    sections.push({
      title: t(locale, 'search.routesTitle'),
      note: entries.routes.items.items.every((r) => !r.method)
        ? t(locale, 'search.routeScreenNote')
        : t(locale, 'search.routeRequestNote'),
      items: take(entries.routes.items.items).map((route) => ({
        type: 'route' as const,
        id: `route:${route.routeId}`,
        url: route.url,
        handler: route.handler,
        location: `${basename(route.file)}:${route.line}`,
        nodeId: route.handlerId,
      })),
    });
  }

  if (entries.files.items.length > 0) {
    sections.push({
      title: t(locale, 'search.filesTitle'),
      note: t(locale, 'search.filesNote'),
      items: take(entries.files.items).map((file) =>
        symbolItem(
          file,
          t(locale, 'entry.fileMeta', {
            calls: tCountUnit(locale, 'calls', file.calls),
            reaches: tCountUnit(locale, 'files', file.reaches),
          }),
          locale
        )
      ),
    });
  }

  if (entries.tests.items.length > 0) {
    sections.push({
      title: t(locale, 'search.testsTitle'),
      note: t(locale, 'search.testsNote'),
      items: take(entries.tests.items).map((test) =>
        symbolItem(
          test,
          t(locale, 'search.testMeta', {
            reaches: tCountUnit(locale, 'files', test.reaches),
          }),
          locale
        )
      ),
    });
  }

  if (entries.hubs.items.length > 0) {
    sections.push({
      title: t(locale, 'search.hubsTitle'),
      note: t(locale, 'search.hubsNote'),
      items: take(entries.hubs.items).map((hub) =>
        symbolItem(
          hub,
          tCountUnit(locale, 'dependents', hub.dependents),
          locale
        )
      ),
    });
  }

  return {
    sections,
    items: sections.flatMap((section) => section.items),
    hint: null,
    empty:
      sections.length === 0
        ? t(locale, 'search.entryEmpty')
        : null,
  };
}

/* ------------------------------------------------------------- keyboard -- */

/** Wrap-around ↑/↓ over the flat item list. */
export function moveSelection(index: number, delta: number, length: number): number {
  if (length === 0) return 0;
  return (((index + delta) % length) + length) % length;
}
