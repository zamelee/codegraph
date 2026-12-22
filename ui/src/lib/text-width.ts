/**
 * Display-width helpers for terminal-like geometry in the viewer.
 *
 * A CJK glyph takes roughly two ASCII cells, combining marks take none, and
 * an emoji grapheme should be measured as one unit rather than by UTF-16 code
 * units. Keeping these rules here lets every SVG/HTML geometry calculation
 * agree on how much room a label needs.
 */

const segmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

const COMBINING_MARK = /\p{Mark}/u;
const CONTROL = /\p{Cc}/u;
const VARIATION_SELECTOR = /[\uFE00-\uFE0F\u{E0100}-\u{E01EF}]/u;
const EMOJI = /\p{Extended_Pictographic}/u;

function fallbackGraphemes(text: string): string[] {
  const out: string[] = [];
  let current = '';
  let joinNext = false;
  for (const char of text) {
    const combining = COMBINING_MARK.test(char) || VARIATION_SELECTOR.test(char);
    if (current === '' || joinNext || combining) {
      current += char;
    } else {
      out.push(current);
      current = char;
    }
    joinNext = char === '\u200d';
  }
  if (current !== '') out.push(current);
  return out;
}

export function graphemes(text: string): string[] {
  if (segmenter) return Array.from(segmenter.segment(text), (part) => part.segment);
  return fallbackGraphemes(text);
}

function graphemeWidth(grapheme: string): number {
  if (grapheme === '') return 0;
  if (CONTROL.test(grapheme)) return 0;
  if (VARIATION_SELECTOR.test(grapheme) && graphemes(grapheme).length === 1) return 0;
  // A grapheme cluster made only of combining marks occupies no cell of its own.
  let allZero = true;
  for (const char of grapheme) {
    if (char === '\u200d' || COMBINING_MARK.test(char) || VARIATION_SELECTOR.test(char)) continue;
    allZero = false;
    break;
  }
  if (allZero) return 0;
  if (EMOJI.test(grapheme)) return 2;
  for (const char of grapheme) {
    const code = char.codePointAt(0) ?? 0;
    if (COMBINING_MARK.test(char) || VARIATION_SELECTOR.test(char) || char === '\u200d') continue;
    if (
      (code >= 0x1100 && code <= 0x115f) ||
      code === 0x2329 ||
      code === 0x232a ||
      (code >= 0x2e80 && code <= 0xa4cf) ||
      (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xfe10 && code <= 0xfe19) ||
      (code >= 0xfe30 && code <= 0xfe6f) ||
      (code >= 0xff00 && code <= 0xff60) ||
      (code >= 0xffe0 && code <= 0xffe6) ||
      (code >= 0x1f300 && code <= 0x1faff) ||
      (code >= 0x20000 && code <= 0x3fffd)
    ) {
      return 2;
    }
  }
  return 1;
}

/** Visual columns occupied by `text` (ASCII = 1, CJK/full-width/emoji = 2). */
export function displayWidth(text: string): number {
  let width = 0;
  for (const grapheme of graphemes(text)) width += graphemeWidth(grapheme);
  return width;
}

/**
 * Shorten text to at most `maxWidth` display columns, appending `ellipsis`.
 * If the ellipsis itself cannot fit, return an empty string.
 */
export function truncateToWidth(text: string, maxWidth: number, ellipsis = '\u2026'): string {
  if (maxWidth <= 0) return '';
  if (displayWidth(text) <= maxWidth) return text;
  const ellipsisWidth = displayWidth(ellipsis);
  if (ellipsisWidth > maxWidth) return '';
  const budget = maxWidth - ellipsisWidth;
  let out = '';
  let used = 0;
  for (const grapheme of graphemes(text)) {
    const width = graphemeWidth(grapheme);
    if (used + width > budget) break;
    out += grapheme;
    used += width;
  }
  return out + ellipsis;
}

function isWideGrapheme(grapheme: string): boolean {
  return graphemeWidth(grapheme) === 2;
}

function splitWideToken(token: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  let width = 0;
  for (const grapheme of graphemes(token)) {
    const w = graphemeWidth(grapheme);
    if (line !== '' && width + w > maxWidth) {
      lines.push(line);
      line = '';
      width = 0;
    }
    line += grapheme;
    width += w;
  }
  if (line !== '') lines.push(line);
  return lines;
}

/**
 * Word-wrap text to `maxWidth` display columns. CJK and emoji may break
 * between graphemes; a long Latin word stays intact on its own line.
 */
export function wrapToWidth(text: string, maxWidth: number): string[] {
  if (maxWidth <= 0) return text === '' ? [''] : [''];
  const lines: string[] = [];
  const paragraphs = text.split(/\r?\n/);
  for (const paragraph of paragraphs) {
    if (paragraph === '') {
      lines.push('');
      continue;
    }
    const tokens = paragraph.trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
      lines.push('');
      continue;
    }
    let line = '';
    let lineWidth = 0;
    const flush = (): void => {
      if (line !== '') {
        lines.push(line);
        line = '';
        lineWidth = 0;
      }
    };
    for (const token of tokens) {
      const tokenWidth = displayWidth(token);
      if (line !== '' && lineWidth + 1 + tokenWidth <= maxWidth) {
        line += ` ${token}`;
        lineWidth += 1 + tokenWidth;
        continue;
      }
      flush();
      if (tokenWidth <= maxWidth) {
        line = token;
        lineWidth = tokenWidth;
        continue;
      }
      const hasWide = graphemes(token).some(isWideGrapheme);
      if (!hasWide) {
        // Keep a long Latin identifier readable rather than cutting it mid-word.
        lines.push(token);
        continue;
      }
      const chunks = splitWideToken(token, maxWidth);
      for (let i = 0; i < chunks.length - 1; i++) lines.push(chunks[i] as string);
      const tail = chunks[chunks.length - 1] ?? '';
      line = tail;
      lineWidth = displayWidth(tail);
    }
    flush();
  }
  return lines.length > 0 ? lines : [''];
}
