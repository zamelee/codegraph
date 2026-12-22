import { describe, expect, it } from 'vitest';
import {
  displayWidth,
  truncateToWidth,
  wrapToWidth,
} from '../ui/src/lib/text-width';

describe('display width', () => {
  it('measures ASCII, CJK, combining marks and emoji by grapheme', () => {
    expect(displayWidth('abc')).toBe(3);
    expect(displayWidth('中文')).toBe(4);
    expect(displayWidth('e\u0301')).toBe(1);
    expect(displayWidth('👩‍💻')).toBe(2);
    expect(displayWidth('Ａ')).toBe(2);
  });

  it('truncates according to display columns and refuses an oversized ellipsis', () => {
    expect(truncateToWidth('abcdefgh', 5)).toBe('abcd…');
    expect(truncateToWidth('abcdefgh', 0)).toBe('');
    expect(truncateToWidth('中文代码', 5)).toBe('中文…');
    expect(truncateToWidth('e\u0301e\u0301e\u0301', 2)).toBe('e\u0301…');
  });

  it('wraps CJK by grapheme and keeps long Latin words whole', () => {
    expect(wrapToWidth('aa supercalifragilistic bb', 8)).toEqual([
      'aa',
      'supercalifragilistic',
      'bb',
    ]);
    expect(wrapToWidth('你好世界', 4)).toEqual(['你好', '世界']);
    expect(wrapToWidth('看👩‍💻看', 4)).toEqual(['看👩‍💻', '看']);
  });
});
