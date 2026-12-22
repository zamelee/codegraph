/**
 * The viewer's language layer: dictionaries, locale detection, Chinese flow
 * questions, and the display models' localized wording.
 *
 * The rule these tests protect is the one in `ui/src/lib/i18n.ts`: labels are
 * translated, while protocol values (routes, symbol names, kinds, JSON keys)
 * stay as they are. Existing callers that pass no locale must keep getting
 * English, so the English assertions live beside the Chinese ones.
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  detectLocale,
  LOCALE_STORAGE_KEY,
  messages,
  resolveLocale,
  t,
  tCount,
  tCountUnit,
} from '../ui/src/lib/i18n';
import { kindWord } from '../ui/src/lib/kinds';
import {
  buildEntryPalette,
  buildSearchPalette,
  kindGroupTitle,
  locationOf,
  parseFlowQuery,
} from '../ui/src/lib/search-model';
import {
  buildEntryPanel,
  directoryOf,
  fileRow,
  frameworkPhrase,
  hubRow,
  originLabel,
  routeRow,
  testRow,
} from '../ui/src/lib/entry-model';
import {
  hopStatusWord,
  trailDecay,
  trailMeta,
  trailNameProblem,
  trailOpens,
  trailTitle,
  trailsReadOnlyReason,
} from '../ui/src/lib/trails-model';
import { degradedReasonText } from '../ui/src/lib/degraded-reason';
import { sourceReasonText } from '../ui/src/lib/source-reason';
import type {
  WireEntryFile,
  WireEntryHub,
  WireEntryPoints,
  WireEntryRoute,
  WireEntryTest,
  WireNodeRef,
  WireSearch,
  WireSearchResult,
} from '../ui/src/lib/api';
import {
  deadCodeHeadline,
  deadCodeRowMeta,
  exclusionPhrases,
  groupMeta,
} from '../ui/src/lib/deadcode-model';
import type { WireTrail, WireTrailHop, WireTrailHopStatus } from '../ui/src/lib/wire';

/* ------------------------------------------------------------- fixtures -- */

function result(over: Partial<WireSearchResult> = {}): WireSearchResult {
  return {
    id: over.id ?? `method:${over.name ?? 'load'}`,
    kind: 'method',
    name: 'load',
    qualifiedName: 'Service::load',
    file: 'src/service.ts',
    line: 42,
    endLine: 60,
    language: 'typescript',
    test: false,
    matchKind: 'exact',
    ...over,
  } as WireSearchResult;
}

function answer(items: WireSearchResult[]): WireSearch {
  return {
    query: 'q',
    text: 'q',
    filters: { kinds: [], languages: [], paths: [], names: [] },
    results: { total: items.length, shown: items.length, truncated: false, items },
    groups: [],
  };
}

function ref(over: Partial<WireNodeRef> = {}): WireNodeRef {
  return {
    id: 'function:x',
    name: 'x',
    kind: 'function',
    qualifiedName: 'x',
    file: 'src/x.ts',
    line: 1,
    endLine: 2,
    language: 'typescript',
    signature: null,
    exported: true,
    generated: false,
    test: false,
    ...over,
  } as WireNodeRef;
}

function route(over: Partial<WireEntryRoute> = {}): WireEntryRoute {
  return {
    url: 'POST /users',
    method: 'POST',
    path: '/users',
    handler: 'createUser',
    handlerKind: 'function',
    file: 'src/routes.ts',
    line: 11,
    handlerId: 'function:createUser',
    routeFile: 'src/routes.ts',
    routeLine: 4,
    routeId: 'route:src/routes.ts:4:POST:/users',
    ...over,
  };
}

function file(over: Partial<WireEntryFile> = {}): WireEntryFile {
  return {
    ...ref({ id: 'file:src/bin/cli.ts', kind: 'file', name: 'cli.ts', file: 'src/bin/cli.ts' }),
    calls: 9,
    reaches: 37,
    dependents: 3,
    ...over,
  } as WireEntryFile;
}

function test(over: Partial<WireEntryTest> = {}): WireEntryTest {
  return {
    ...ref({
      id: 'file:__tests__/a.test.ts',
      kind: 'file',
      name: 'a.test.ts',
      file: '__tests__/a.test.ts',
    }),
    reaches: 12,
    refs: 40,
    ...over,
  } as WireEntryTest;
}

function hub(over: Partial<WireEntryHub> = {}): WireEntryHub {
  return {
    ...ref({ id: 'interface:Node', name: 'Node', kind: 'interface', file: 'src/types.ts', line: 42 }),
    dependents: 264,
    ...over,
  } as WireEntryHub;
}

function entryPoints(over: Partial<WireEntryPoints> = {}): WireEntryPoints {
  return {
    frameworks: ['go'],
    routes: {
      routed: true,
      routeCount: 1,
      items: { total: 1, shown: 1, truncated: false, items: [route()] },
    },
    files: { total: 92, shown: 1, truncated: true, items: [file()] },
    tests: { total: 1, shown: 1, truncated: false, items: [test()] },
    hubs: { total: 351, shown: 1, truncated: true, items: [hub()] },
    index: { lastIndexedAt: 1, files: 20 },
    timing: { elapsedMs: 3, cached: false },
    ...over,
  } as WireEntryPoints;
}

function hop(
  name: string,
  status: WireTrailHopStatus = 'ok',
  dir: WireTrailHop['dir'] = 'down'
): WireTrailHop {
  const alive = status !== 'missing';
  return {
    dir,
    name,
    qualifiedName: name,
    kind: 'function',
    savedFile: 'src/a.ts',
    savedLine: 10,
    status,
    id: alive ? `function:${name}` : null,
    file: alive ? 'src/a.ts' : null,
    line: alive ? 10 : null,
    note: status === 'ok' ? null : `${name} ${status}`,
  };
}

function trail(hops: WireTrailHop[], over: Partial<WireTrail> = {}): WireTrail {
  const resolved = hops.filter((h) => h.id !== null);
  return {
    id: 'a-walk',
    name: 'A walk',
    note: '',
    author: 'Ada',
    createdAt: '2026-08-01T00:00:00.000Z',
    updatedAt: '2026-08-02T00:00:00.000Z',
    hops,
    resolved: resolved.length,
    intact: hops.every((h) => h.status === 'ok'),
    encoded: resolved.length > 0 ? resolved.map((h) => `d${h.id}`).join(',') : null,
    openFrom: 1,
    openCount: resolved.length,
    openId: resolved.length > 0 ? (resolved[resolved.length - 1] as WireTrailHop).id : null,
    ...over,
  };
}

/* ---------------------------------------------------------- dictionaries -- */

describe('the message dictionaries', () => {
  it('have the same keys, and every Chinese message is filled in', () => {
    expect(Object.keys(messages['zh-CN']).sort()).toEqual(Object.keys(messages.en).sort());
    for (const value of Object.values(messages['zh-CN'])) {
      expect(value.trim()).not.toBe('');
    }
  });

  it('interpolate named parameters and leave missing ones visible', () => {
    expect(
      t('zh-CN', 'project.summary', { nodes: 3, edges: 4, files: 2 })
    ).toBe('3 个符号 · 4 条边 · 2 个文件已索引');
    expect(t('en', 'search.flowHint', { from: 'sync', to: 'read' })).toBe(
      'Reading the path from sync to read. Below it, what each name matches.'
    );
    expect(t('zh-CN', 'search.flowHint')).toBe(
      '正在读取从 {from} 到 {to} 的路径。下方是这两个名称的匹配结果。'
    );
    expect(t('zh-CN', 'project.summary', { nodes: 3 })).toContain('{edges}');
  });

  it('selects singular/plural and count-unit phrases', () => {
    expect(tCount('en', 'count.calls.one', 'count.calls.many', 1)).toBe('1 call');
    expect(tCount('en', 'count.calls.one', 'count.calls.many', 2)).toBe('2 calls');
    expect(tCount('zh-CN', 'count.files.one', 'count.files.many', 1)).toBe('1 个文件');
    expect(tCount('zh-CN', 'count.files.one', 'count.files.many', 2)).toBe('2 个文件');
    expect(tCountUnit('en', 'hops', 1)).toBe('1 hop');
    expect(tCountUnit('zh-CN', 'calls', 3)).toBe('3 次调用');
    expect(tCountUnit('zh-CN', 'references', 1)).toBe('1 处引用');
    expect(tCountUnit('zh-CN', 'dependents', 264)).toBe('264 个依赖项');
  });

  it('has a Chinese label for every engine node kind', () => {
    expect(kindWord('class', 'zh-CN')).toBe('类');
    expect(kindWord('type_alias', 'zh-CN')).toBe('类型别名');
    expect(kindWord('enum_member', 'zh-CN')).toBe('枚举成员');
    expect(kindWord('custom_kind', 'zh-CN')).toBe('custom kind');
    expect(kindWord(null, 'zh-CN')).toBe('符号');
    // No locale keeps the existing English output.
    expect(kindWord('class')).toBe('class');
    expect(kindWord(null)).toBe('symbol');
  });

  it('does not expose any protocol value as a translatable key', () => {
    const keys = Object.keys(messages.en);
    expect(keys.some((key) => key.startsWith('route.'))).toBe(false);
    expect(keys.some((key) => key.startsWith('api.'))).toBe(false);
    expect(keys.some((key) => key.startsWith('node.'))).toBe(false);
  });
});

/* -------------------------------------------------------------- locale -- */

describe('locale resolution', () => {
  it('prefers a stored preference, then the browser, then English', () => {
    expect(resolveLocale('en', 'zh-CN')).toBe('en');
    expect(resolveLocale('zh-CN', 'en-US')).toBe('zh-CN');
    expect(resolveLocale(null, 'zh-CN')).toBe('zh-CN');
    expect(resolveLocale(null, 'en-US')).toBe('en');
    expect(resolveLocale(null, null)).toBe('en');
  });

  it('maps any Chinese tag to zh-CN and ignores unsupported values', () => {
    expect(resolveLocale(null, 'zh')).toBe('zh-CN');
    expect(resolveLocale(null, 'zh-Hans-CN')).toBe('zh-CN');
    expect(resolveLocale(null, 'zh_TW')).toBe('zh-CN');
    expect(resolveLocale(null, 'zh-Hant')).toBe('zh-CN');
    expect(resolveLocale(null, 'en-GB')).toBe('en');
    expect(resolveLocale('fr-FR', 'zh-CN')).toBe('zh-CN');
    expect(resolveLocale('zh-CN', 'fr-FR')).toBe('zh-CN');
    expect(resolveLocale('  ', 'fr-FR')).toBe('en');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('detects from storage before navigator, and survives unavailable storage', () => {
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => (key === LOCALE_STORAGE_KEY ? 'zh-CN' : null),
    });
    vi.stubGlobal('navigator', { language: 'en-US' });
    expect(detectLocale()).toBe('zh-CN');

    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('storage disabled');
      },
    });
    vi.stubGlobal('navigator', { language: 'zh-Hans-CN' });
    expect(detectLocale()).toBe('zh-CN');

    vi.stubGlobal('localStorage', {
      getItem: () => null,
    });
    vi.stubGlobal('navigator', { language: 'fr-FR' });
    expect(detectLocale()).toBe('en');
  });

  it('falls back to English when neither storage nor navigator is available', () => {
    vi.stubGlobal('localStorage', undefined);
    vi.stubGlobal('navigator', undefined);
    expect(detectLocale()).toBe('en');
  });
});

/* ---------------------------------------------------------- flow queries -- */

describe('Chinese flow questions', () => {
  it('recognises both Chinese word orders and the supported verbs', () => {
    expect(parseFlowQuery('如何从 execute 到达 getFile')).toEqual({
      from: 'execute',
      to: 'getFile',
    });
    expect(parseFlowQuery('sync 如何到达 read？')).toEqual({ from: 'sync', to: 'read' });
    expect(parseFlowQuery('如何从 execute 调用到 getFile?')).toEqual({
      from: 'execute',
      to: 'getFile',
    });
    expect(parseFlowQuery('  sync 如何走到 read  ')).toEqual({ from: 'sync', to: 'read' });
  });

  it('keeps only the last segment of a qualified name', () => {
    expect(parseFlowQuery('如何从 CodeGraph.sync 到达 Cache.read')).toEqual({
      from: 'sync',
      to: 'read',
    });
  });

  it('leaves ordinary Chinese searches alone and rejects a self-path', () => {
    expect(parseFlowQuery('搜索符号')).toBeNull();
    expect(parseFlowQuery('如何从 sync 到达 sync')).toBeNull();
    expect(parseFlowQuery('sync 如何工作')).toBeNull();
    // The English grammar is unchanged.
    expect(parseFlowQuery('how does execute reach getFile')).toEqual({
      from: 'execute',
      to: 'getFile',
    });
  });
});

/* ---------------------------------------------------------- search models -- */

describe('localized search models', () => {
  const nodes = [
    result({ id: 'm1', name: 'load', kind: 'method' }),
    result({ id: 'f1', name: 'loader', kind: 'function' }),
  ];

  it('groups by localized kind and starts a Chinese flow palette', () => {
    const palette = buildSearchPalette(
      [answer(nodes)],
      { from: 'sync', to: 'read' },
      null,
      'zh-CN'
    );
    expect(palette.sections.map((s) => s.title)).toEqual(['调用流', '方法', '函数']);
    expect(palette.items[0]).toMatchObject({
      type: 'flow',
      from: 'sync',
      to: 'read',
      location: '作为调用流查看',
    });
    expect(palette.sections[0]?.note).toBe('两者之间的调用路径，每一跳一张卡片。');
    expect(palette.hint).toBe('正在读取从 sync 到 read 的路径。下方是这两个名称的匹配结果。');
  });

  it('localizes empty results and the file location fallback', () => {
    expect(buildSearchPalette([answer([])], null, null, 'zh-CN').empty).toBe(
      '索引中没有匹配该内容的符号或文件。'
    );
    expect(kindGroupTitle('module', 2, 'zh-CN')).toBe('模块');
    expect(kindGroupTitle('method', 3)).toBe('Methods');
    expect(kindGroupTitle('method', 1)).toBe('Method');
    expect(
      locationOf(result({ kind: 'file', file: 'README.md', name: 'README.md' }), 'zh-CN')
    ).toBe('项目根目录');
    expect(locationOf(result({ file: 'src/mcp/tools.ts', line: 412 }))).toBe('tools.ts:412');
  });

  it('localizes the entry-point palette without changing its default English', () => {
    const zh = buildEntryPalette(entryPoints(), { locale: 'zh-CN' });
    expect(zh.sections.map((s) => s.title)).toEqual([
      '路由',
      '会执行代码的文件',
      '测试',
      '被依赖最多',
    ]);
    expect(zh.sections[1]?.items[0]?.meta).toBe('模块级 9 次调用 · 到达 37 个文件');
    expect(zh.sections[3]?.items[0]?.meta).toBe('264 个依赖项');
    expect(zh.sections[0]?.items[0]).toMatchObject({
      type: 'route',
      url: 'POST /users',
      handler: 'createUser',
      location: 'routes.ts:11',
    });

    const en = buildEntryPalette(entryPoints());
    expect(en.sections.map((s) => s.title)).toEqual([
      'Routes',
      'Files that run something',
      'Tests',
      'Most depended on',
    ]);
    expect(en.sections[1]?.items[0]?.meta).toBe(
      '9 calls at module level · reaches 37 files'
    );
  });
});

/* ----------------------------------------------------------- entry models -- */

describe('localized entry models', () => {
  it('formats route, file, test and hub rows in Chinese', () => {
    const r = routeRow(route(), 'zh-CN');
    expect(r.meta).toBe('createUser · routes.ts:11');
    expect(r.title).toBe('POST /users → createUser（src/routes.ts:11），注册于 src/routes.ts:4');

    expect(fileRow(file({ dependents: 0 }), 'zh-CN').meta).toBe(
      '模块级 9 次调用 · 到达 37 个文件 · 没有文件导入它'
    );
    expect(fileRow(file()).meta).toBe('9 calls at module level · reaches 37 files');
    expect(testRow(test(), 'zh-CN').meta).toBe('覆盖 12 个文件 · 40 处引用');
    expect(hubRow(hub(), 'zh-CN').meta).toBe('264 个依赖项 · types.ts:42');
  });

  it('localizes section headings, meta, notes and the empty state', () => {
    const panel = buildEntryPanel(entryPoints(), 'zh-CN');
    expect(panel.sections.map((s) => s.title)).toEqual([
      '路由',
      '含顶层调用的文件',
      '测试',
      '被依赖最多',
    ]);
    expect(panel.sections.find((s) => s.id === 'routes')?.note).toBe(
      '来自外部的请求会到达这里 — 显示 URL 以及处理它的符号。'
    );
    expect(panel.sections.find((s) => s.id === 'files')?.meta).toBe('1 / 至少 92');
    expect(panel.rows).toEqual(panel.sections.flatMap((s) => s.groups.flatMap((g) => g.rows)));

    const empty = buildEntryPanel(
      entryPoints({
        routes: {
          routed: false,
          routeCount: 0,
          items: { total: 0, shown: 0, truncated: false, items: [] },
        },
        files: { total: 0, shown: 0, truncated: false, items: [] },
        tests: { total: 0, shown: 0, truncated: false, items: [] },
        hubs: { total: 0, shown: 0, truncated: false, items: [] },
      }),
      'zh-CN'
    );
    expect(empty.empty).toBe(
      '此索引中没有路由、没有在模块级执行代码的文件、没有触达外部代码的测试，也还没有被依赖的符号。'
    );

    // Default stays English for callers that do not opt in.
    const en = buildEntryPanel(entryPoints());
    expect(en.sections[0]?.title).toBe('Routes');
    expect(en.sections.find((s) => s.id === 'files')?.meta).toBe('1 of at least 92');
  });

  it('localizes folders, framework lists and row-origin labels', () => {
    expect(directoryOf('package.json', 'zh-CN')).toBe('项目根目录');
    expect(directoryOf('src/bin/cli.ts')).toBe('src/bin');
    expect(frameworkPhrase([], 'zh-CN')).toBe('');
    expect(frameworkPhrase(['gin'], 'zh-CN')).toBe('gin');
    expect(frameworkPhrase(['gin', 'spring'], 'zh-CN')).toBe('gin 与 spring');
    expect(frameworkPhrase(['gin', 'spring', 'rails'], 'zh-CN')).toBe('gin、spring 与 rails');
    expect(frameworkPhrase(['gin', 'spring', 'rails'])).toBe('gin, spring and rails');

    expect(originLabel('route', 'zh-CN')).toBe('路由');
    expect(originLabel('file', 'zh-CN')).toBe('在模块级运行');
    expect(originLabel('test', 'zh-CN')).toBe('测试');
    expect(originLabel('hub', 'zh-CN')).toBe('被依赖');
    expect(originLabel('hub')).toBe('depended on');
  });
});

/* ---------------------------------------------------------- trail models -- */

describe('localized trail models', () => {
  it('localizes the meta, decay and openable messages', () => {
    expect(trailMeta(trail([hop('a', 'ok', 'start'), hop('b'), hop('c')]), 'zh-CN')).toBe(
      '3 跳 · Ada'
    );
    expect(trailMeta(trail([hop('a', 'ok', 'start')], { author: '' }))).toBe('1 hop');
    expect(hopStatusWord('ok', 'zh-CN')).toBe('仍在');
    expect(hopStatusWord('moved', 'zh-CN')).toBe('已移动');
    expect(hopStatusWord('ambiguous', 'zh-CN')).toBe('有歧义');
    expect(hopStatusWord('missing', 'zh-CN')).toBe('已消失');

    const missing = trailDecay(
      trail([hop('a', 'ok', 'start'), hop('gone', 'missing'), hop('gone2', 'missing')]),
      'zh-CN'
    );
    expect(missing?.tone).toBe('warn');
    expect(missing?.text).toBe('已有 2 跳移动或重命名（gone 与 gone2），现已不在索引中。');

    const capped = trailDecay(
      trail(
        ['a', 'b', 'c', 'd', 'e'].map((name) => hop(name, 'missing', 'start'))
      ),
      'zh-CN'
    );
    expect(capped?.text).toBe('已有 5 跳移动或重命名（a、b 与 c，其余 2 个），现已不在索引中。');

    expect(trailDecay(trail([hop('a', 'ok', 'start'), hop('b', 'ambiguous')]), 'zh-CN')?.text).toBe(
      'b 现在对应多个符号 — 已显示最接近的匹配。'
    );
    expect(trailDecay(trail([hop('a', 'ok', 'start'), hop('b', 'moved')]), 'zh-CN')).toEqual({
      tone: 'note',
      text: 'b 自保存以来已移动到其他文件。',
    });
    expect(trailDecay(trail([hop('a', 'ok', 'start')]), 'zh-CN')).toBeNull();
    expect(trailDecay(trail([hop('a', 'ok', 'start'), hop('gone', 'missing')]))?.text).toContain(
      'moved or renamed'
    );
  });

  it('localizes partial trails and saved titles', () => {
    const partial = trail([hop('a'), hop('b'), hop('c')], { openFrom: 2, openCount: 2 });
    expect(trailOpens(partial, 'zh-CN')).toBe('可打开第 2–3 跳（共 3 跳）。');
    expect(trailOpens(partial)).toBe('Opens hops 2–3 of 3.');

    const single = trail([hop('a'), hop('b'), hop('c')], { openFrom: 2, openCount: 1 });
    expect(trailOpens(single, 'zh-CN')).toBe('可打开第 2 跳（共 3 跳）。');

    const dead = trail([hop('a', 'missing')], {
      encoded: null,
      resolved: 0,
      openCount: 0,
      openId: null,
    });
    expect(trailOpens(dead, 'zh-CN')).toBe('这条轨迹在当前索引中没有任何一跳能解析。');

    const walked = trail([hop('a', 'ok', 'start'), hop('b', 'ok', 'down'), hop('c', 'ok', 'up')]);
    expect(trailTitle(walked, 'zh-CN')).toBe('a → b ← c — 保存于 2026-08-02');
    expect(trailTitle(walked)).toBe('a → b ← c — saved 2026-08-02');
  });

  it('localizes save-name validation without changing the default', () => {
    expect(trailNameProblem('   ', 120, 'zh-CN')).toBe('请为这条轨迹命名。');
    expect(trailNameProblem('x'.repeat(121), 120, 'zh-CN')).toBe('名称过长（最多 120 个字符）。');
    expect(trailNameProblem('ok', 120, 'zh-CN')).toBeNull();
    expect(trailNameProblem('   ', 120)).toContain('name');
  });

  it('localizes built-in read-only reasons but leaves custom reasons alone', () => {
    expect(
      trailsReadOnlyReason(
        {
          readOnlyReason: 'This viewer was started with --read-only, so trails cannot be saved.',
        },
        'zh-CN'
      )
    ).toBe('此查看器正以只读模式运行。');
    expect(
      trailsReadOnlyReason(
        { readOnlyReason: 'The host stores no trails.', readOnlyCode: undefined },
        'zh-CN'
      )
    ).toBe('The host stores no trails.');
    expect(
      trailsReadOnlyReason(
        { readOnlyReason: 'Server sentence.', readOnlyCode: 'read-only' },
        'zh-CN'
      )
    ).toBe('此查看器正以只读模式运行。');
  });
});

/* ------------------------------------------------------ localized reasons -- */

describe('localized runtime reasons', () => {
  it('localizes the watcher degrade ids and keeps the underlying error', () => {
    const failed = {
      reason: 'CodeGraph auto-sync failed 4 times in a row.',
      code: 'sync-failed' as const,
      params: { count: 4, error: 'EACCES: permission denied' },
    };
    const zh = degradedReasonText(failed, 'zh-CN');
    expect(zh).toContain('连续失败 4 次');
    expect(zh).toContain('EACCES: permission denied');
    expect(degradedReasonText(failed)).toBe(failed.reason);
    expect(
      degradedReasonText({ reason: 'custom', code: 'watch-exhausted' }, 'zh-CN')
    ).toContain('系统监视文件数');
    expect(
      degradedReasonText({ reason: 'custom host sentence', code: null }, 'zh-CN')
    ).toBe('custom host sentence');
    expect(
      degradedReasonText({ reason: 'raw fallback', code: 'sync-failed', params: null }, 'zh-CN')
    ).toBe('raw fallback');
  });

  it('localizes source refusal ids for both surfaces and falls back cleanly', () => {
    expect(sourceReasonText('too big', 'too-large', 'zh-CN')).toBe(
      '此文件过大，无法在此读取。'
    );
    expect(sourceReasonText('drifted', 'drift', 'zh-CN', 'flow-card')).toBe(
      '上次索引同步后磁盘内容已变化 — 不显示源码。'
    );
    expect(sourceReasonText('gone', 'missing-on-disk', 'zh-CN')).toContain('磁盘上已不存在');
    expect(sourceReasonText('old server sentence', undefined, 'zh-CN')).toBe(
      'old server sentence'
    );
    expect(sourceReasonText('too big', 'too-large')).toBe('too big');
  });
});

/* ---------------------------------------------------------------- dead code -- */

describe('localized dead-code models', () => {
  const payload = {
    rows: { total: 2, shown: 2, truncated: false, items: [] },
    groups: [
      {
        file: 'src/a.ts',
        generated: true,
        test: false,
        lines: 7,
        rows: [
          {
            ...ref({ id: 'function:a', name: 'a', kind: 'function' }),
            lines: 4,
            members: { total: 1, shown: 0, truncated: true, items: [] },
          },
          {
            ...ref({ id: 'function:b', name: 'b', kind: 'function' }),
            lines: 3,
            members: { total: 0, shown: 0, truncated: false, items: [] },
          },
        ],
      },
    ],
    candidates: 12,
    excluded: [
      { reason: 'tests', count: 3, label: 'in test files' },
      { reason: 'exported', count: 1, label: 'exported' },
    ],
    excludedTotal: 4,
    kinds: ['function'],
    includeExported: false,
    includeTests: false,
    includeGenerated: false,
    bounded: false,
    corroborated: true,
    timing: { elapsedMs: 1 },
  } as const;

  it('pluralizes counts through the locale table', () => {
    expect(deadCodeHeadline(payload, 'zh-CN')).toBe('2 个符号，位于 1 个文件 · 7 行');
    expect(groupMeta(payload.groups[0], 'zh-CN')).toBe('2 个符号 · 7 行 · 生成代码');
    expect(deadCodeRowMeta(payload.groups[0].rows[0], 'zh-CN')).toBe(
      '函数 · 4 行 · 1 个成员随之不可达'
    );
  });

  it('maps exclusion ids to Chinese without touching the English default', () => {
    expect(exclusionPhrases(payload, 'zh-CN')).toEqual([
      '3 个位于测试文件',
      '1 个已导出、声明在头文件中，或合并进库/全局类型',
    ]);
    expect(exclusionPhrases(payload)).toEqual([
      '3 in test files',
      '1 exported, declared in a header, or merged into a library or global type',
    ]);
  });
});
