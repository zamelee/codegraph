/**
 * Small, dependency-free dictionaries for the viewer's UI copy.
 *
 * Route names, query parameters, symbol kinds and tool/command names are
 * protocol values and deliberately stay untranslated. Only labels and sentences
 * shown to the reader live here.
 */

export const LOCALE_STORAGE_KEY = 'codegraph-ui:locale';

export type Locale = 'en' | 'zh-CN';

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'zh-CN'];

const en = {
  'common.cancel': 'Cancel',
  'common.projectRoot': 'project root',
  'common.loading': 'Loading…',
  'common.driftPrefix': 'changed on disk after the last index sync —',
  'toast.indexUpdated': 'Index updated · reloaded',

  'nav.home': 'CodeGraph home',
  'nav.views': 'Views',
  'nav.screens': 'Screens',
  'nav.steps': 'Steps',
  'nav.entry': 'Entry points',
  'nav.map': 'Map',
  'nav.symbol': 'Symbol',
  'nav.flow': 'Flow',
  'nav.dead': 'Dead code',
  'topbar.indexedProject': 'Indexed project',
  'topbar.liveUpdatesOff': 'Live updates off',
  'topbar.degradedTitle':
    '{reason} This page no longer refreshes itself — reload it after a sync.',
  'topbar.degraded.watchExhausted':
    'OS watch/file limit exhausted; auto-sync is disabled. Run `codegraph sync` (or install git sync hooks) to refresh the graph after changes.',
  'topbar.degraded.rootGone':
    'The project folder was deleted or moved away while watched; auto-sync is disabled. Run `codegraph sync` once it is back.',
  'topbar.degraded.lockHeld':
    'Another process held the CodeGraph file lock past the retry budget; auto-sync is disabled. Run `codegraph sync` once the other writer finishes (or install git sync hooks).',
  'topbar.degraded.syncFailed':
    'CodeGraph auto-sync failed {count} times in a row; auto-sync is disabled. Last error: {error}',
  'topbar.notLive': 'Not live',
  'topbar.notLiveTitle':
    'Lost the connection to codegraph ui and stopped retrying. Focus this tab to try again, or reload the page.',
  'locale.switchToZh': 'Switch to Chinese',
  'locale.switchToEn': 'Switch to English',

  'project.summary': '{nodes} symbols · {edges} edges · {files} files indexed',

  'search.placeholder':
    'Search a symbol or file, or ask “how does execute reach getFile” — press / to focus',
  'search.label': 'Search symbols and files',
  'search.flowTitle': 'Flow',
  'search.flowNote': 'The call path between them, one card per hop.',
  'search.flowReadAsFlow': 'read as a flow',
  'search.entryPointsTitle': 'Entry points',
  'search.entryPointsNote': 'Where a flow starts — routes, files that run something, tests.',
  'search.flowHint': 'Reading the path from {from} to {to}. Below it, what each name matches.',
  'search.empty': 'No symbol or file in the index matches that.',
  'search.routesTitle': 'Routes',
  'search.routeScreenNote': 'A screen of the app.',
  'search.routeRequestNote': 'A request from outside arrives here.',
  'search.filesTitle': 'Files that run something',
  'search.filesNote':
    'Statements at the top level of the file — a CLI, a worker entry, a script.',
  'search.testMeta': 'exercises {reaches}',
  'search.testsTitle': 'Tests',
  'search.testsNote': 'What already exercises this code, widest reach first.',
  'search.hubsTitle': 'Most depended on',
  'search.hubsNote': 'The symbols a change radiates furthest from.',
  'search.entryEmpty':
    'This index has no routes, no file that runs anything, no test that reaches outside itself, and nothing depended on yet.',

  'palette.results': 'Search results',
  'palette.searching': 'Searching…',
  'palette.generated': '{name} — tool-generated',

  'entry.title': 'Entry points',
  'entry.intro':
    'Where a flow starts — every list below is read out of the graph, not guessed from a filename. Open a row to read the code, or use',
  'entry.introProject':
    'Where a flow starts in {project} — every list below is read out of the graph, not guessed from a filename. Open a row to read the code, or use',
  'entry.introSuffix': 'to draw the path from it to a second symbol.',
  'entry.flowChip': 'Flow ›',
  'entry.drawFlow': 'Draw a flow',
  'entry.drawFlowButton': 'Draw the flow',
  'entry.reachesPlaceholder': 'a symbol it reaches',
  'entry.reachesAria': 'The symbol {name} should reach',
  'entry.orPickOther': 'or pick the other end with',
  'entry.hereChip': '→ here',
  'entry.loadFailure': 'Could not read the entry points — {reason}',
  'entry.readingGraph': 'Reading the graph…',
  'entry.section.routes': 'Routes',
  'entry.section.routesScreenNote':
    'A screen of the app — its path, and the component that renders it.',
  'entry.section.routesRequestNote':
    'A request from outside arrives here — the URL, and the symbol that serves it.',
  'entry.section.files': 'Top-level files with calls',
  'entry.section.filesNote':
    'Statements at the top level of the file — a CLI, a worker entry, a script.',
  'entry.section.tests': 'Tests',
  'entry.section.testsNote': 'What already exercises this code, widest reach first.',
  'entry.section.hubs': 'Most depended on',
  'entry.section.hubsNote': 'Not where the project starts — where a change radiates furthest.',
  'entry.empty':
    'This index has no routes, no file that runs anything at module level, no test that reaches outside itself, and nothing depended on yet.',
  'entry.notInIndex': 'not in the index',
  'entry.routeTitle':
    '{url} → {handler} ({file}:{line}), registered at {routeFile}:{routeLine}',
  'entry.fileMeta': '{calls} at module level · reaches {reaches}',
  'entry.testMeta': 'exercises {reaches} · {refs}',
  'entry.hubMeta': '{dependents} · {where}',
  'entry.nothingImportsSuffix': ' · nothing imports it',
  'entry.countOf': '{shown} of {total}',
  'entry.countOfAtLeast': '{shown} of at least {total}',
  'entry.frameworkJoinSep': ', ',
  'entry.frameworkJoinLast': ' and ',
  'entry.originRoute': 'route',
  'entry.originFile': 'runs at module level',
  'entry.originTest': 'test',
  'entry.originHub': 'depended on',
  'entry.flowStartTitle': 'Start a flow from {name}',
  'entry.flowCancelTitle': 'Stop drawing a flow from here',
  'entry.flowEndTitle': 'Draw the path that ends at {name}',
  'entry.showing':
    'Showing {shown} of {total} — the rest are in the index, not on this list.',
  'entry.showingFloored':
    'Showing {shown} of at least {total} — the rest are in the index, not on this list.',

  'count.calls.one': '{count} call',
  'count.calls.many': '{count} calls',
  'count.files.one': '{count} file',
  'count.files.many': '{count} files',
  'count.references.one': '{count} reference',
  'count.references.many': '{count} references',
  'count.dependents.one': '{count} dependent',
  'count.dependents.many': '{count} dependents',
  'count.hops.one': '{count} hop',
  'count.hops.many': '{count} hops',
  'count.directDependents.one': '{count} direct dependent',
  'count.directDependents.many': '{count} direct dependents',
  'count.testFiles.one': '{count} test file',
  'count.testFiles.many': '{count} test files',
  'count.routes.one': '{count} route',
  'count.routes.many': '{count} routes',
  'count.lines.one': '{count} line',
  'count.lines.many': '{count} lines',
  'count.symbols.one': '{count} symbol',
  'count.symbols.many': '{count} symbols',
  'count.callers.one': '{count} caller',
  'count.callers.many': '{count} callers',
  'count.callees.one': '{count} callee',
  'count.callees.many': '{count} callees',
  'count.members.one': '{count} member',
  'count.members.many': '{count} members',
  'count.extractionErrors.one': '{count} extraction error',
  'count.extractionErrors.many': '{count} extraction errors',
  'count.types.one': '{count} type',
  'count.types.many': '{count} types',
  'count.nameOnlyMatches.one': '{count} name-only match',
  'count.nameOnlyMatches.many': '{count} name-only matches',
  'count.links.one': '{count} link',
  'count.links.many': '{count} links',
  'count.pairs.one': '{count} pair',
  'count.pairs.many': '{count} pairs',
  'count.loops.one': '{count} loop',
  'count.loops.many': '{count} loops',
  'count.groups.one': '{count} group',
  'count.groups.many': '{count} groups',
  'count.modules.one': '{count} module',
  'count.modules.many': '{count} modules',
  'count.screens.one': '{count} screen',
  'count.screens.many': '{count} screens',
  'count.ways.one': '{count} way',
  'count.ways.many': '{count} ways',
  'count.transitions.one': '{count} transition',
  'count.transitions.many': '{count} transitions',
  'count.conditional.one': '{count} conditional',
  'count.conditional.many': '{count} conditional',
  'count.dependentsOnIt.one': '{count} depends on it',
  'count.dependentsOnIt.many': '{count} depend on it',

  'symbol.notFound': 'No such symbol',
  'symbol.loadFailure': 'Could not load this symbol',
  'symbol.loading': 'Loading…',
  'symbol.aria.calledBy': 'Called by',
  'symbol.aria.calls': 'Calls',
  'symbol.calls': 'Calls',
  'symbol.calledBy': 'Called by',
  'symbol.stepUp': '← step up',
  'symbol.stepDown': 'step down →',
  'symbol.sameFile': 'same file',
  'symbol.topLevel': '{name} (top level)',
  'symbol.exported': 'exported',
  'symbol.hub': 'hub · {callers}',
  'symbol.hubCount': 'hub · {count}',
  'symbol.hubTitle': 'Changing this reaches a lot of the repo',
  'symbol.in': 'in',
  'symbol.creates': 'creates',
  'symbol.navigatesTo': 'navigates to',
  'symbol.passesAsValue': 'passes as value',
  'symbol.usesType': 'uses type',
  'symbol.callsWord': 'calls',
  'symbol.confidence': 'confidence {value}',
  'symbol.resolvedBy': 'resolved by {value}',
  'symbol.outsideTitle':
    '{name} is not in the index — nothing here resolves it',
  'symbol.synthesized': 'synthesized',
  'symbol.via': 'via {via}',
  'symbol.when': 'when {condition}',
  'symbol.whenTitle':
    'The call runs only under this condition — read from the source as it is now',
  'symbol.synthesizedTitle':
    'A synthesized edge — dynamic dispatch the parser cannot see',
  'symbol.openAt': 'Open {name} at line {line}',
  'symbol.origin': 'you came from here',
  'symbol.callerEmpty': 'Nothing in the graph calls or references this symbol.',
  'symbol.callerEmptyExported':
    'Nothing in the graph calls or references this symbol — it is exported, so callers may live outside the index (or it is an entry point).',
  'symbol.tests': 'Tests',
  'symbol.testsMeta': '· {calls} from {files}',
  'symbol.uncertain': 'Uncertain',
  'symbol.uncertainMeta': '· {matches}, confidence < 0.6',
  'symbol.hiddenCallers':
    '+{count} more callers not shown — this symbol has more than the rail lists.',
  'symbol.hiddenCallees': '+{count} more callees not shown.',
  'symbol.outsideCalls': '+{calls} into symbols outside the index',
  'symbol.outsideTypeRefs': '{references} into symbols outside the index',
  'symbol.outsideCallsOnly': '+{calls} into symbols outside the index.',
  'symbol.outsideTypeRefsOnly': '{references} into symbols outside the index.',
  'symbol.outsideBoth': '+{calls} · {references} into symbols outside the index.',
  'symbol.emptyContainerCalls':
    'A {kind} makes no calls itself — its members do. Open one from the outline.',
  'symbol.emptyLeafCalls': 'This symbol makes no resolved calls — a leaf.',
  'symbol.sourceUnavailable': 'Source is not available for this symbol.',
  'symbol.sourceLoadError': 'Could not load this source — {reason}',
  'symbol.driftTooLongBefore':
    "indexed line ranges may be shifted, and the file is too long to stand in for this symbol's body here —",
  'symbol.driftTooLongLink': 'open its current source',
  'symbol.driftTooLongAfter': '. The next sync picks it up.',
  'symbol.driftInline':
    "indexed line ranges may be shifted; showing the file's current source. The next sync picks it up.",
  'symbol.test.reached': 'Reached by tests · {files}, within {hops}',
  'symbol.test.noneWithin': 'No test reaches this within {hops}',
  'symbol.test.noneDirect': 'No test calls this directly',
  'symbol.test.reachedTitle': 'No test file reaches this symbol within the caller hops searched.',
  'symbol.test.noneTitle':
    'The caller search ran out of budget — only direct callers were checked.',
  'symbol.relation.implements': 'implements',
  'symbol.relation.extends': 'extends',
  'symbol.relation.implementedBy': 'implemented by',
  'symbol.relation.extendedBy': 'extended by',
  'symbol.relation.usesTypes': 'uses types',
  'symbol.modifier.async': 'async',
  'symbol.modifier.static': 'static',
  'symbol.modifier.abstract': 'abstract',
  'symbol.modifier.private': 'private',
  'symbol.modifier.protected': 'protected',
  'symbol.modifier.internal': 'internal',
  'symbol.modifier.readonly': 'readonly',
  'symbol.modifier.override': 'override',
  'symbol.kind.type': 'type',
  'symbol.kind.typeAlias': 'type alias',
  'symbol.members': 'Members',
  'symbol.satisfies': 'satisfies',
  'symbol.overrides': 'overrides',
  'symbol.overrideImplementsTitle':
    'Declares a member {base} requires — matched by name.',
  'symbol.overrideExtendsTitle':
    'Redeclares a member of {base} — matched by name.',
  'symbol.membersTruncated':
    'Showing {shown} of {total} members — open the file to see the rest.',
  'symbol.sourceGapCalls': '⋯ {count} lines without calls',
  'symbol.sourceGapMore': '⋯ {count} more lines',
  'symbol.blast.title': 'Blast radius',
  'symbol.blast.directDependents': 'direct dependents',
  'symbol.blast.withinHops': '{count} within {hops} hops',
  'symbol.blast.barTitle':
    'Scaled to the widest radius in the index: {symbols} within {hops} hops.',
  'symbol.blast.legendDirect': 'dark: direct dependents',
  'symbol.blast.legendWithin': 'light: within {hops} hops',
  'symbol.blast.legendScale': 'scaled to the widest radius in the index',
  'symbol.blast.legendEstimated':
    '(measured across its {count} most-depended-on symbols)',
  'symbol.blast.details': 'What would need re-checking if this changed',
  'symbol.blast.moreFiles': '+{count} more files',
  'symbol.blast.testsNote':
    'plus {calls} from {files} — the tests that would catch a regression.',
  'symbol.hierarchy.title': 'Type hierarchy',
  'symbol.hierarchy.above': '{count} above',
  'symbol.hierarchy.below': '{count} below',
  'symbol.hierarchy.hint': 'supertypes above · subtypes below',
  'symbol.hierarchy.matchedBy': 'matched by {via}',
  'symbol.hierarchy.matchedByAt': 'matched by {via} at {at}',
  'symbol.hierarchy.resolver': 'the resolver',
  'symbol.hierarchy.at': 'at {at}',
  'symbol.hierarchy.via': 'via {via}',
  'symbol.hierarchy.resolverShort': 'resolver',
  'symbol.hierarchy.moreBelow': '+{count} below',
  'symbol.hierarchy.fold': 'Fold',
  'symbol.hierarchy.more': '+{count} more {noun}',
  'symbol.hierarchy.noun.subtypes': 'subtypes',
  'symbol.hierarchy.noun.implementations': 'implementations',
  'symbol.hierarchy.noun.subclasses': 'subclasses',
  'symbol.hierarchy.polymorphic':
    'A call through {name} dispatches to {count} implementations — no single static target.',
  'symbol.hierarchy.truncated':
    'Showing {shown} of {total} subtypes',
  'symbol.hierarchy.deeper': 'Deeper subtypes exist below the levels walked',
  'symbol.hierarchy.moreAbove': '{count} more supertypes above',

  'file.notFound': 'Not in the index',
  'file.loadFailure': 'Could not load this file',
  'file.loading': 'Loading…',
  'file.importedBy': 'Imported by',
  'file.imports': 'Imports',
  'file.emptyImportedBy':
    'Nothing in the index reaches into this file. It is either an entry point, or nothing depends on it yet.',
  'file.emptyImports':
    'This file reaches nothing else in the index — it depends on nothing the graph holds.',
  'file.generated': 'generated',
  'file.test': 'test',
  'file.topLevelRuns': 'Runs {calls} at the top level —',
  'file.seeCalls': 'see what it calls',
  'file.extractionErrors': '{errors} — the outline may be incomplete',
  'file.driftOutline':
    'indexed line ranges may be shifted, so the outline below is the shape the file had when it was indexed —',
  'file.readCurrentSource': 'read its current source',
  'file.driftOutlineAfter': '. The next sync picks it up.',
  'file.mode.label': 'File view mode',
  'file.mode.outline': 'Outline',
  'file.mode.source': 'Source',
  'file.outline.title': 'Outline',
  'file.outline.sourceOrder': 'in source order',
  'file.outline.line': 'line {line}',
  'file.outline.empty':
    'Nothing was extracted from this file — it holds no symbols the graph recognises, only top-level code, or a language without an extractor.',
  'file.outline.truncated':
    'Showing {shown} of {total} symbols. The rest are in the index; this screen caps what it draws.',
  'file.outline.railTruncated': 'Showing {shown} of {total} symbols.',
  'file.rail.testsAtEnd': '{files} at the end of the list.',
  'file.rail.outside': 'Outside the index',
  'file.rail.importedAt': 'imported at line {lines}',
  'file.rail.outsideNote':
    'Packages and runtime modules — nothing was indexed for them, so this viewer cannot open them.',
  'file.rail.calledFrom': 'called from line {lines}',
  'file.lengthUnknown': 'length unknown',
  'file.arc.none': 'No calls in this file reach another symbol in it.',
  'file.arc.stays': '{count} call stays within this file',
  'file.arc.stayMany': '{count} calls stay within this file',
  'file.arc.crowded':
    'showing the ones the symbol under the pointer takes part in',
  'file.railNoteTitle':
    'One row per pair: a symbol in this file, and a symbol it reaches.',
  'file.calls': 'Calls',
  'file.showing': 'showing {shown}',
  'file.outsideRefs': '{references} outside the index',
  'file.driftSource':
    "indexed line ranges may be shifted; showing the file's current source, with the call arcs, ports and rail switched off — they are drawn from lines this file no longer has. The next sync picks it up.",
  'file.unreadable': 'it could not be read from disk.',
  'file.sourceUnavailable': 'Source is not available for this file.',
  'file.arc.label':
    'line {fromLine} calls {target}, defined {direction} at line {toLine}',
  'file.arc.above': 'above',
  'file.arc.below': 'below',
  'file.sourceLoadError': 'Could not load this source — {reason}',
  'source.tooLarge': 'The file is too large to read here.',
  'source.drift':
    'This file changed on disk after the last index sync, so the line numbers the graph holds no longer match it.',
  'source.unreadable': 'The file is in the index but could not be read from disk.',
  'source.missingOnDisk': 'The file is in the index but no longer on disk.',
  'source.driftOmitted':
    'This file changed on disk after the last index sync, so the indexed line ranges no longer reliably match. Source is omitted rather than risk showing a different symbol’s code; it returns after the next sync.',
  'source.driftCurrent':
    'This file changed on disk after the last index sync. These are its current lines; the indexed line ranges — symbol bodies, call sites, ports — no longer match them. The next sync picks it up.',
  'source.driftCurrentEmpty':
    'This file changed on disk after the last index sync. The requested lines are past the end of its current contents.',

  'common.rendering': 'Rendering…',
  'common.copyImage': 'Copy image',
  'common.downloadSvg': 'Download SVG',
  'common.imageCopied': 'Image copied · paste it into a comment',
  'common.imageSaved': 'Clipboard unavailable · image saved instead',
  'common.imageError': 'The image could not be made.',
  'common.imageRenderError': 'The image could not be rendered.',
  'common.imageCanvasError': 'This browser would not give up a 2D canvas.',
  'common.imageEncodeError': 'The image could not be encoded.',
  'common.svgSaved': 'SVG saved',
  'common.fileSaveError': 'The file could not be saved.',
  'common.serverUnreachable': 'The codegraph ui server is not answering.',
  'common.serverUnreachableHint':
    'It may have been stopped — restart it with `codegraph ui` and reload this page.',
  'common.serverAnsweredStatus': 'The server answered {status}.',
  'common.cannotDrawSteps': 'This viewer cannot draw steps.',
  'common.cannotSaveTrails': 'This viewer cannot save trails.',
  'common.cannotDeleteTrails': 'This viewer cannot delete trails.',
  'common.readOnlyViewer': 'This viewer is running read-only.',

  'home.nothingSelected': 'Nothing selected',
  'home.searchLead': 'Search for a symbol or a file to start reading. Press',
  'home.searchLeadProject': 'Search for a symbol or a file to start reading in {project}. Press',
  'home.focusSearch': 'to focus the search box.',
  'home.readingHelp':
    'Every symbol you open shows who calls it on the left, its verbatim source in the middle, and what it calls on the right — each callee lined up with the line that makes the call.',
  'home.whereToStart': 'Where to start',
  'home.allEntryPoints': 'All entry points ›',

  'trails.title': 'Saved trails',
  'trails.reading': 'Reading saved trails…',
  'trails.emptyBefore':
    'No saved trails yet. Walk a path through the code, then press',
  'trails.emptyAfter': 'on the trail bar to keep it.',
  'trails.export': 'Export',
  'trails.delete': 'Delete',
  'trails.deleteConfirm': 'Delete?',
  'trails.bounded': 'Only the first trails in the directory are listed.',
  'trails.status.ok': 'still here',
  'trails.status.moved': 'moved',
  'trails.status.ambiguous': 'ambiguous',
  'trails.status.missing': 'gone',
  'trails.decay.missing':
    '{hops} moved or renamed since this was saved — {names} no longer in the index.',
  'trails.decay.ambiguousOne': '{names} now names more than one symbol — showing the closest match.',
  'trails.decay.ambiguousMany': '{names} now name more than one symbol — showing the closest match.',
  'trails.decay.moved': '{names} moved to another file since this was saved.',
  'trails.opens.none': 'None of this trail resolves in the current index.',
  'trails.opens.single': 'Opens {range} of {total}.',
  'trails.opens.range': 'Opens {range} of {total}.',
  'trails.openHop': 'hop {from}',
  'trails.openRange': 'hops {from}–{to}',
  'trails.savedAt': ' — saved {date}',
  'trails.nameProblemEmpty': 'Give the trail a name.',
  'trails.nameProblemTooLong': 'That name is too long (max {max} characters).',
  'trails.nameListSep': ', ',
  'trails.nameListAnd': ' and ',
  'trails.nameListMore': ' and {count} more',
  'trailbar.label': 'Trail',
  'trailbar.empty':
    'Step into a call on the right, or up to a caller on the left — the trail records the path.',
  'trailbar.arrowUp': 'stepped up to a caller',
  'trailbar.arrowDown': 'stepped down into a call',
  'trailbar.arrowJump': 'jumped here',
  'trailbar.readAsFlow': 'Read as flow',
  'trailbar.saveTrail': 'Save trail',
  'trailbar.clear': 'Clear',
  'trailbar.nameLabel': 'Name this trail',
  'trailbar.namePlaceholder': 'How a request reaches the handler',
  'trailbar.saving': 'Saving…',
  'trailbar.replace': 'Replace',
  'trailbar.save': 'Save',
  'trailbar.replacesHint': 'Replaces the saved trail of the same name.',
  'trailbar.savedTo': '{hops} · saved to {directory}',
  'trailbar.toastSaved': 'Trail saved · {name}',
  'trailbar.toastReplaced': 'Trail replaced · {name}',

  'notFound.title': 'No such view',
  'notFound.message': 'does not match a view. Try',
  'notFound.theStart': 'the start',
  'notFound.period': '.',

  'flow.endCapLead': 'Where the graph stops.',
  'flow.endCapRuntime': '{name} chooses its next call at runtime.',
  'flow.endCapLast': '{name} is the last symbol on this path.',
  'flow.endCapRuntimeKey': 'the key is a runtime value',
  'flow.endCapMoreSites.one': '+{count} more such site here',
  'flow.endCapMoreSites.many': '+{count} more such sites here',
  'flow.endCapSiteHeadline': '{label} at line {line}',
  'flow.endCapCandidates.one': '{count} candidate target ›',
  'flow.endCapCandidates.many': '{count} candidate targets ›',
  'flow.endCapQuiet':
    'No dynamic-dispatch site was detected in its body, so nothing here explains the break.',
  'flow.endCapUncertainHeading.one':
    '{count} name-only match not followed (confidence < 0.6)',
  'flow.endCapUncertainHeading.many':
    '{count} name-only matches not followed (confidence < 0.6)',
  'flow.endCapFurther.one':
    'It makes {count} further resolved call this path does not need.',
  'flow.endCapFurther.many':
    'It makes {count} further resolved calls this path does not need.',
  'flow.endCapMissed': 'Never reaches {names}…',
  'flow.endCapMissedDone': 'Never reaches {names}.',
  'flow.endCapTooGeneric':
    'key `{key}` is too generic to shortlist ({count}+ matches)',
  'flow.boundary.computed-call': 'computed member call',
  'flow.boundary.dynamic-import': 'dynamic import',
  'flow.boundary.ruby-send': 'send dispatch',
  'flow.boundary.php-dynamic': 'dynamic call',
  'flow.boundary.reflection': 'reflective dispatch',
  'flow.boundary.proxy-reflect': 'Proxy/Reflect dispatch',
  'flow.boundary.typed-bus': 'typed message dispatch',
  'flow.boundary.var-key-dispatch': 'string-keyed dispatch (runtime key)',
  'flow.boundary.selector': 'selector dispatch',
  'flow.boundary.getattr-call': 'getattr dispatch',
  'flow.boundary.getattr-assign': 'getattr dispatch (assigned, called later)',
  'flow.mechanism.callback': 'callback',
  'flow.mechanism.react-render': 'React render',
  'flow.mechanism.interface-impl': 'interface impl',
  'flow.mechanism.express-mount': 'Express mount',
  'flow.mechanism.elysia-use': 'Elysia use',
  'flow.mechanism.event-emitter': 'event emitter',
  'flow.mechanism.jsx-child': 'JSX child',
  'flow.mechanism.native-event': 'native event',
  'flow.mechanism.queue': 'queue',
  'flow.mechanism.typed-bus': 'typed bus',
  'flow.viaMechanism': 'via {mechanism}',
  'flow.registeredAt': 'registered at {at}',
  'flow.calledBy': 'called by',
  'flow.edge.calls': 'calls',
  'flow.edge.imports': 'imports',
  'flow.edge.exports': 'exports',
  'flow.edge.references': 'references',
  'flow.edge.type_of': 'type of',
  'flow.edge.returns': 'returns',
  'flow.edge.instantiates': 'instantiates',
  'flow.edge.overrides': 'overrides',
  'flow.edge.decorates': 'decorates',
  'flow.edge.navigates': 'navigates',
  'flow.edge.extends': 'extends',
  'flow.edge.implements': 'implements',
  'flow.edge.contains': 'contains',
  'flow.endOfStaticPath': 'end of static path',
  'flow.line': 'line {line}',
  'flow.key': 'key',
  'flow.card.callsHere': '{name} calls {target} here',
  'flow.card.calls': 'calls {target}',
  'flow.card.drift': 'Changed on disk after the last index sync — source is not shown.',
  'flow.card.unreadable': 'This file is in the index but could not be read.',
  'flow.card.noSource': 'Source outside this slice or this index.',
  'flow.title': 'Flow',
  'flow.chooserAria': 'Which path to draw',
  'flow.allPaths': 'All {count} paths',
  'flow.noteTrail':
    'Your trail, read as a flow: each card is opened at the line that carried you to the next one.',
  'flow.notePartial':
    'No static path connects them. The card is where the looking stopped — a call whose target is chosen at runtime — and the cap names the form, the key and who could be on the other side.',
  'flow.noteDirected':
    'Every card is a call the graph recorded. A dashed link is a hop no one can see in the source — a callback, an interface, a re-render — and it names where it was wired.',
  'flow.noteLongest':
    'The longest call path among the symbols you named, the same one codegraph_explore leads with.',
  'flow.exportAll': 'all {count} paths',
  'flow.exportFlow': 'flow',
  'flow.exportEmpty': 'There is no strip to export yet.',
  'flow.errorTitle': 'The flow could not be built',
  'flow.loading': 'Following the calls…',
  'flow.emptyTitle': 'Nothing to follow yet',
  'flow.emptyHelpBefore': 'Ask for a path in the search box — “how does execute reach getFile”, or',
  'flow.emptyHelpAfter': '— or walk a trail and read it as a flow.',
  'flow.noPathTitle': 'No path between them',
  'flow.asked': 'Asked: {from} to {to}.',
  'flow.ambiguousCount': 'names {count} definitions.',
  'flow.ambiguousChosen': 'This path runs through the one in {file}:{line}.',
  'flow.ambiguousNone': 'None of them are on this path.',
  'flow.unresolved': 'names nothing in this index.',
  'flow.reason.unresolved': 'No match for {names} in this index.',
  'flow.reason.noDirectedPath':
    'No chain of calls reaches {to} from {from} within {maxHops} hops. The path may run through a dynamic dispatch — a callback, a registry, a reflective call — that no static edge records.',
  'flow.reason.tooFewSymbols':
    'Name at least two symbols: a flow is a path between them.',
  'flow.reason.notConnected':
    'Those symbols do not call one another, directly or through one intermediate.',
  'flow.reason.trailGone':
    'None of the symbols on this trail are still in the index. Re-index, or start a new trail.',

  'map.layer.entry': 'entry points',
  'map.layer.foundations': 'foundations — depend on nothing below',
  'map.island': 'nothing depends on this',
  'map.key.title': 'Key',
  'map.key.module': 'A module — one directory, with the symbols and files in it',
  'map.key.weight':
    'The bar along the bottom is how much leans on it — files elsewhere that reference straight into it, against the most depended-on box here. The count is on the box',
  'map.key.depends':
    'Depends on — the box above calls, imports, extends or names a type from the box below. Thicker is more references',
  'map.key.dependsFallback':
    '; here the layering had too few imports to trust, so it used raw counts',
  'map.key.back':
    'Points back up — the lighter half of a mutual dependency, or a link with no import or declared type behind it. Drawn only while a module it touches is selected',
  'map.key.axis': 'top / bottom',
  'map.key.axisNote':
    'A module sits one layer above everything it depends on, so entry points end up at the top and the foundations — which depend on nothing below — at the bottom',
  'map.key.selected':
    'Selected: click a module to bring out its links and list its files; everything more than one hop away fades',
  'map.key.island':
    'No link in the index arrives here — a script, a workflow, an unreferenced corner',
  'map.key.test': 'More than half its files are tests; off unless you turn tests on',
  'map.key.generated': 'Every file in it is tool-generated — nobody wrote it and nobody edits it',
  'map.key.hidden': '{count} hidden',
  'map.key.hiddenNote':
    'Links carrying fewer than {minWeight} references wait until you select a module they touch, so a weak coincidence never draws as a dependency',
  'map.tooltip.module': '{label} — {meta}',
  'map.tooltip.select': 'Select {label}',
  'map.edge.calls': 'calls',
  'map.edge.imports': 'imports',
  'map.edge.references': 'references',
  'map.edge.instantiates': 'instantiates',
  'map.edge.extends': 'extends',
  'map.edge.implements': 'implements',
  'map.edge.navigates': 'navigates',

  'screens.originOnScreens': 'on {screens}',
  'screens.edgeWays': '{ways}',
  'screens.edgeWaysConditional': '{ways} · {conditional}',
  'screens.tooltip.origin':
    '{label} — navigates, but no screen reaches it within the walk. In {sub}.',
  'screens.tooltip.screen': '{label} — rendered by {sub}',
  'screens.tooltip.entry': '. The entry screen.',
  'screens.tooltip.unreached': '. No transition in the graph reaches it from the entry.',
  'screens.tooltip.open': ' Double-click for what happens here.',
  'screens.errorTitle': 'The screens could not be read',
  'screens.loading': 'Reading screens and transitions…',
  'screens.unroutedTitle': 'No screen navigation in this graph',
  'screens.unroutedNoRoutes':
    'This view draws the routes a UI framework binds to components and the navigation calls that reach them. The index has no routes and no navigation between them — it is not an app with screens, or its router is one CodeGraph does not read yet.',
  'screens.unroutedHasRoutes':
    'This view draws the routes a UI framework binds to components and the navigation calls that reach them. The index has routes but no navigation between them — it is not an app with screens, or its router is one CodeGraph does not read yet.',
  'screens.key.title': 'Key',
  'screens.key.transition': 'Transition — the destination is written at the call',
  'screens.key.inferred': "Destination inferred from a helper's return value",
  'screens.key.back':
    'Goes back up the picture (returning) — leaves the top of its box, arrives at the bottom of the other',
  'screens.key.label':
    "The last condition checked before the transition, beside the screen at the other end of the selected screen's line; ← when it arrives there. None = always",
  'screens.key.screen': 'A screen — its path and the component that renders it',
  'screens.key.entry': 'The entry screen; each row down is one more transition away',
  'screens.key.origin':
    'Not a screen: shared chrome, or a trigger no screen reaches — a row above what it opens',
  'screens.key.unreached': 'Nothing reaches it from the entry (bottom band)',
  'screens.tip.ways': '{count} ways',
  'screens.tip.via': 'via {via}',
  'screens.tip.more': '+{count} more',
  'screens.side.origin': 'navigates from outside any screen',
  'screens.side.happens': 'What happens here →',
  'screens.side.clear': 'clear',
  'screens.side.hidden.one':
    '{count} condition not drawn on the picture for want of room — hover a row below to see it on its line.',
  'screens.side.hidden.many':
    '{count} conditions not drawn on the picture for want of room — hover a row below to see each on its line.',
  'screens.side.opensFrom': 'Opens from',
  'screens.side.goesTo': 'Goes to',
  'screens.side.entryHint': 'The entry screen — the app starts here.',
  'screens.side.nothingReaches': 'Nothing in the graph navigates here.',
  'screens.side.navigationLeaves': 'No navigation leaves this screen.',
  'screens.side.via': 'via {via}',
  'screens.side.ways': '{count} ways',
  'screens.side.name': 'Screens',
  'screens.side.summary': '{screens} screens · {transitions} transitions',
  'screens.side.summaryTriggered':
    '{screens} screens · {transitions} transitions · {origins} triggered outside a screen.',
  'screens.side.summaryTriggeredPlain':
    '{screens} screens · {transitions} transitions · {origins} triggered outside a screen',
  'screens.side.intro':
    'The entry screen is at the top; each row down is one more transition away from it. Click a screen and each of its transitions is labelled at the far end of its line — beside the screen it leads to or comes from — with the last condition checked before it happens; hover the line, or its row here, for the whole chain and the calls it travels through.',
  'screens.side.legend':
    "Solid: the destination is written at the call. Dashed grey: it comes back from a helper's return value (inferred). Dashed accent: a transition back up the picture (returning), drawn around the boxes rather than through them. Dashed box: a trigger that is not a screen — shared chrome, or code no screen's render chain reaches.",
  'screens.side.unreached.one':
    "{count} screen in the band at the bottom: no transition in the graph reaches it from the entry — opened by something the graph cannot see (a layout's initial route, a deep link), or unused.",
  'screens.side.unreached.many':
    "{count} screens in the band at the bottom: no transition in the graph reaches them from the entry — opened by something the graph cannot see (a layout's initial route, a deep link), or unused.",
  'screens.side.dropped.one':
    '{count} navigation could not be attributed: the walk back to a screen hit a hub.',
  'screens.side.dropped.many':
    '{count} navigations could not be attributed: the walk back to a screen hit a hub.',
  'screens.side.mostConnected': 'Most connected',

  'condition.when': 'WHEN',
  'condition.and': 'AND',
  'condition.or': 'OR',
  'condition.not': 'NOT',
  'condition.always': 'always',

  'program.viaHelper': 'via a helper',
  'program.via': 'via {name}',
  'program.againAgain': 'again and again',
  'program.foreachItem': 'for each item',
  'program.foreachBy': 'for each {by}',
  'program.againWhile': 'again while {by}',
  'program.later': 'later',
  'program.laterBy': 'later · {by}',
  'program.together': 'together',
  'program.togetherBy': 'together · {by}',

  'steps.kind.endpoint.one': 'endpoint',
  'steps.kind.endpoint.many': 'endpoints',
  'steps.kind.page.one': 'page',
  'steps.kind.page.many': 'pages',
  'steps.kind.screen.one': 'screen',
  'steps.kind.screen.many': 'screens',
  'steps.kind.handler.one': 'handler',
  'steps.kind.handler.many': 'handlers',
  'steps.kind.serverCall.one': 'call to the server',
  'steps.kind.serverCall.many': 'calls to the server',
  'steps.kind.nativeCall.one': 'native call',
  'steps.kind.nativeCall.many': 'native calls',
  'steps.kind.tierCall.one': 'call to another tier',
  'steps.kind.tierCall.many': 'calls to another tier',
  'steps.kind.nativeEvent.one': 'native event',
  'steps.kind.nativeEvent.many': 'native events',
  'steps.kind.serverEvent.one': 'arrives from the server',
  'steps.kind.serverEvent.many': 'arrive from the server',
  'steps.kind.queueEvent.one': 'arrives from a queue or bus',
  'steps.kind.queueEvent.many': 'arrive from a queue or bus',
  'steps.kind.dataCall.one': 'data call',
  'steps.kind.dataCall.many': 'data calls',
  'steps.kind.storeAction.one': 'store action',
  'steps.kind.storeAction.many': 'store actions',
  'steps.kind.outside.one': 'outside the index',
  'steps.kind.outside.many': 'outside the index',
  'steps.kind.start.one': 'start',
  'steps.kind.start.many': 'start',
  'steps.trigger.after': ' · after {after}',
  'steps.trigger.pageLoad': 'page load',
  'steps.sub.native': 'native',
  'steps.sub.server': 'server',
  'steps.sub.anotherTier': 'another tier',
  'steps.sub.data': 'data',
  'steps.sub.store': 'store',
  'steps.sub.handler': 'handler',
  'steps.arm.yes': 'yes',
  'steps.arm.no': 'no',
  'steps.arm.else': 'else',

  'dead.caveat': 'No static reference in the index — dynamic use is possible.',
  'dead.nothing': 'Nothing on this list.',
  'dead.headlineFull': '{symbols} in {files} · {lines}',
  'dead.headlineTruncated': '{shown} of {total} symbols in {files} · {lines}',
  'dead.scale':
    '{candidates} symbols in this index carry no incoming reference at all; {excluded} of them were left off this list.',
  'dead.unreachableMembers.one': '{count} member unreachable with it',
  'dead.unreachableMembers.many': '{count} members unreachable with it',
  'dead.generated': 'generated',
  'dead.exclusion.tests': '{count} in test files',
  'dead.exclusion.generated': '{count} in generated files',
  'dead.exclusion.exported':
    '{count} exported, declared in a header, or merged into a library or global type',
  'dead.exclusion.exportsUnknown':
    '{count} in languages this index records no exports for',
  'dead.exclusion.declarations': '{count} abstract, or declared on an interface',
  'dead.exclusion.decorated':
    '{count} carrying a decorator, so a framework registers them',
  'dead.exclusion.overriding': '{count} overriding a member declared further up',
  'dead.exclusion.hooks':
    '{count} framework hooks, called by name on classes that skip the interface',
  'dead.exclusion.implicit':
    '{count} named something the language calls by itself',
  'dead.exclusion.vendored': '{count} in vendored directories',
  'dead.exclusion.testScope': '{count} inside a test module',
  'dead.exclusion.markup':
    '{count} in component files, where markup can reference them invisibly',
  'dead.exclusion.unreachableFile':
    '{count} in files nothing reaches — islands, drawn on the map',
  'dead.exclusion.unresolvedName':
    '{count} sharing a name the index failed to resolve somewhere',
  'dead.exclusion.ambiguousName':
    '{count} sharing a name with a symbol that IS referenced',
  'dead.exclusion.mentioned':
    '{count} written more than once in a file that can reach them',
  'dead.exclusion.unreadable': '{count} in files that could not be read',
  'dead.exclusion.nested': '{count} folded into a container on this list',
  'dead.emptyReferenced':
    'Every symbol in this index is referenced by something. Nothing to show.',
  'dead.emptyAllExported':
    'Every one of the {count} symbols with no incoming reference has a reason to be reachable anyway — see the list of exclusions below.',
  'dead.emptyExcluded':
    'All {count} symbols with no incoming reference are either reachable from outside this repository or excluded for the reasons below. Turn on "including exported" to see the ones the index cannot check.',
  'dead.title': 'Dead code',
  'dead.intro':
    'Symbols no import, call or reference in this index reaches, largest first. Everything below is what the graph can see; the notes under the list are what it cannot.',
  'dead.toggle.internal': 'Internal only',
  'dead.toggle.exported': 'Including exported',
  'dead.toggle.toInternalTitle':
    'Back to symbols nothing outside this repository could import either',
  'dead.toggle.toExportedTitle':
    'Also list symbols something outside this repository could import — the index cannot check those',
  'dead.failure': 'Could not read the list — {reason}',
  'dead.failureUnknown': 'The list could not be read.',
  'dead.loading': 'Reading the graph…',
  'dead.warn':
    'Exported symbols are on this list. Nothing in this repository references them, but anything outside it can — a published package, another service, a script. Read each one before you believe it.',
  'dead.exportedChip': 'exported',
  'dead.moreMembers': '+{count} more',
  'dead.notCorroborated':
    'The rows were not checked against the text of the files that can reach them, so a reference the extractor did not record would not have been caught.',
  'dead.bounded':
    'The scan stopped at its cap — this index holds more unreferenced symbols than were considered.',
  'dead.truncated':
    'Showing {shown} of {total} — the rest are in the index, not on this list.',

  'map.errorTitle': 'The map could not be built',
  'map.loading': 'Aggregating the graph by module…',
  'map.emptyTitle': 'Nothing to draw here',
  'map.emptyBody': 'No indexed files sit under this root. Pick another root on the right.',
  'map.emptyBodyNoTests':
    'No indexed files sit under this root, or every module under it is test code. Pick another root on the right.',
  'map.captionProject': '{project} · {modules}',
  'map.captionSelected': '{base} · {selected} selected',
  'map.projectFallback': 'the project',
  'map.exportEmpty': 'There is no map to export yet.',
  'map.tip.edges.one': '{count} edge',
  'map.tip.edges.many': '{count} edges',
  'map.tip.declared': '{count} through an import or a declared type',
  'map.side.title': 'Architecture map',
  'map.side.intro':
    'Derived from the graph, not drawn by hand: each module sits one layer above the modules it depends on, so reading top to bottom follows the dependency direction. Line weight is how many calls, imports and type references cross the link.',
  'map.side.showing': 'Showing',
  'map.side.grouping': 'Grouping',
  'map.side.autoDepth': 'automatic — {depth}',
  'map.side.depth.one': 'top-level folders',
  'map.side.depth.many': '{count} folders deep',
  'map.side.includeTests': 'Include test modules',
  'map.side.thin.one':
    '{links} carrying fewer than {min} references is hidden until you select a module it touches.',
  'map.side.thin.many':
    '{links} carrying fewer than {min} references are hidden until you select a module they touch.',
  'map.side.declared':
    'The layering uses the {declared} of {total} links with an import, a qualified name, an inheritance clause or a typed receiver behind them. Bare name matches still count toward line weight, but they do not decide what sits above what.',
  'map.side.raw':
    'Too few links here carry an import or a declared type, so the layering uses raw reference counts. A name shared by two unrelated modules can move a box.',
  'map.side.uncertain.one':
    '{refs} below confidence {below} is excluded from every count on this screen — it is a name-only guess.',
  'map.side.uncertain.many':
    '{refs} below confidence {below} are excluded from every count on this screen — they are name-only guesses.',
  'map.side.mutual': 'Mutual dependencies',
  'map.side.mutualNote': '{pairs} — the lighter direction, dashed when selected',
  'map.side.backRefs.one': '{count} back-reference',
  'map.side.backRefs.many': '{count} back-references',
  'map.side.more': '+{count} more',
  'map.side.cycles': 'Dependency cycles',
  'map.side.cyclesNote': '{loops} of three or more modules',
  'map.side.circular': 'Circular imports between files',
  'map.side.groups': '{groups}',
  'map.side.filesInGroup': '{count} files ·',
  'map.side.moreFiles': '+{count} more files in this group',
  'map.side.moreGroups': '+{count} more groups',
  'map.side.clear': 'clear',
  'map.side.genAll': 'all tool-generated',
  'map.side.genPart': '{count} tool-generated',
  'map.side.symbolsInFiles': '{symbols} in {files}',
  'map.side.generatedTitle': '{file} — tool-generated',
  'map.side.reach':
    '{files} outside it, across {modules}, reference straight into it — the floor on what a change here has to be checked against, and the bar along the bottom of the box.',
  'map.side.island':
    'Nothing in the index depends on this module — no import, call or reference crosses into it. It may be an entry point, or reached in a way the graph cannot see.',
  'map.side.dependsOn': 'depends on',
  'map.side.dependedOnBy': 'depended on by',
  'map.side.files': 'files',
  'map.side.noneFiles': 'no files in the index for this module',
  'map.side.hint':
    'Hover a link to see what crosses it — the counts by kind and the symbol pairs behind the weight. Click a module to isolate its links and list its files.',
  'map.side.nothing': 'nothing',
  'map.node.titleSymbols': '{id} — {symbols} in {files}',
  'map.node.titleDependents': '. {files} outside it, across {modules}, reference into it.',
  'map.node.titleIsland': '. Nothing in the index depends on it.',
  'map.node.titleGenerated': '. Every file in it is tool-generated.',
  'map.tip.declaredLong': '{base}. {declared} through an import or a declared type.',

  'steps.key.title': 'Key',
  'steps.key.noLine': 'no line',
  'steps.key.regionName': 'Name',
  'steps.key.anchor.order':
    "Where the picture starts; below it, what it does in the code's own order",
  'steps.key.anchor.regions':
    'Where the picture starts; below it, the parts of the {screen}, each with what happens there',
  'steps.key.anchor.tree': 'Where the picture starts; each row down is one more step away',
  'steps.key.region':
    "A region — the component that owns the boxes under its rule, a box above what it sets in motion. One line from the start into each region stands in for the {screen}'s whole fan-out; every other line draws where it leads",
  'steps.key.regionNoLine':
    "A box nothing points at is the region's own doing — run on render or mount, or from a binding written inline. Select it and its line from the {screen} lights, with what fires it",
  'steps.key.stub':
    'What a box leads to, or what reaches it (←), when the two are too far apart for a line to be followed — said in words under the box rather than drawn across the picture. Select the box and every one of its real lines draws',
  'steps.key.endpoint':
    'An endpoint — its verb and path — or a handler: a function a request, a job, an event or a schedule fires; its line says which',
  'steps.key.apiCross':
    'The code crosses a tier: a call into another service or a job put on a queue (⇢), or a job, an event, a message arriving (⇠)',
  'steps.key.dataCall': 'A data call — a function in a store or state file',
  'steps.key.apiEffect':
    'A call that leaves the index: the database, the response, a queue, email, payments, a cache, auth, the network',
  'steps.key.page':
    'A page, an endpoint, or a handler — a function an event, a request or a page load fires; its line says which',
  'steps.key.webCross':
    'The code crosses to the server (⇢ a request, a server action) or comes back from it (⇠ a push, a stream)',
  'steps.key.storeAction': 'A store action — a function in a store file',
  'steps.key.webEffect':
    'A call that leaves the index: the network, the database, the response, storage, a queue, email',
  'steps.key.screen':
    'A screen, or a handler — a function fired from a tap, an option, a listener; its line says the event',
  'steps.key.nativeCross':
    'The code crosses into native (⇢ a bridge call) or comes back from it (⇠ an event)',
  'steps.key.appEffect':
    'A call that leaves the index: the network, storage, the device, telemetry',
  'steps.key.then':
    'And then — the step at the other end happens after this one; the plumbing between them is folded into the line',
  'steps.key.fork':
    'A decision both of whose ways are drawn: the box asks the condition once and each line out answers — yes, no, a case. An arm that answers or leaves ends there',
  'steps.key.guard':
    'A lone guard — an early exit, an if with one drawn side: what has to hold for the step at the other end. No label = it happens either way',
  'steps.key.plumbing':
    'Written inside a helper drawn where it is called; later runs after this returns, together starts at once, for each repeats',
  'steps.key.synth':
    "Established by a synthesized hop (an event channel, a callback, a helper's return value)",
  'steps.key.cut':
    'Not entered: another {screen} (a chapter of its own), or a cap the walk hit — start there to see on',
  'steps.key.leads':
    'Leads to — the plumbing between the two is folded into the line',
  'steps.key.back':
    'Goes back up the picture — leaves the top of its box, arrives at the bottom of the other',
  'steps.key.decision':
    'A decision made inside a box, both of whose ways are drawn: the condition is said once under the box and each line out of it answers — yes, no, a case. These are the only lines labelled before you select anything',
  'steps.key.label':
    "The last condition checked before the step, beside the box at the other end of the selected step's line; ← when it arrives there. None = always",
  'steps.key.otherScreen': 'Not entered: another screen (a chapter of its own), or a cap the walk hit — start there to see on',

  'steps.view.unsupportedTitle': 'This viewer cannot draw steps',
  'steps.view.unsupportedBody':
    'The host it runs in has not wired the steps question. The Screens and Flow views still work.',
  'steps.view.chooserTitle': 'What happens from where?',
  'steps.view.chooserRoutes':
    'Pick an endpoint and this view draws everything it sets in motion — its handler and what runs before it, the calls into the database, a queue, another service, and every response it can send — one box per step, an arrow for every way one leads to the next, and on each arrow the condition under which it happens. Or search a symbol and choose What happens from here.',
  'steps.view.chooserScreens':
    'Pick a screen and this view draws everything it sets in motion — its handlers, the calls that cross into native code, the events that come back, the state it writes, the requests that leave the app — one box per step, an arrow for every way one leads to the next, and on each arrow the condition under which it happens. Or search a symbol and choose What happens from here.',
  'steps.view.readingScreens': 'Reading screens…',
  'steps.view.readingEndpoints': 'Reading endpoints…',
  'steps.view.none':
    'No screens or endpoints in this graph. Open a symbol from the search box and follow What happens from here, or link here directly with #/steps?symbol=<name>.',
  'steps.view.errorTitle': 'The steps could not be read',
  'steps.view.loading': 'Walking from the anchor…',
  'steps.view.noBodyTitle': 'This has no body to read in order',
  'steps.view.noBodyBody':
    'Nothing the picture holds is written inside this symbol — a screen renders handlers that fire on events, and they have no order between them. Read it as what it sets in motion instead.',
  'steps.view.noBodyLink': 'What it sets in motion →',
  'steps.view.firesFrom': 'FIRES FROM',
  'steps.view.in': 'in {where}',
  'steps.view.inside': 'inside {where}(…)',
  'steps.view.via': 'via {via}',
  'steps.view.ways': '{count} ways',
  'steps.view.more': '+{count} more',
  'steps.view.startHere': 'Start here →',
  'steps.view.whereStarts': 'where the picture starts',
  'steps.view.line': 'line {line}',
  'steps.view.clear': 'clear',
  'steps.view.hidden.one':
    '{count} condition not drawn on the picture for want of room — hover a row below to see it on its line.',
  'steps.view.hidden.many':
    '{count} conditions not drawn on the picture for want of room — hover a row below to see each on its line.',
  'steps.view.arrivesFrom': 'Arrives from',
  'steps.view.leadsTo': 'Leads to',
  'steps.view.anchorHint': 'The anchor — the picture starts here.',
  'steps.view.nothingLeads': 'Nothing in the picture leads here.',
  'steps.view.openFlow': 'Open as a flow →',
  'steps.view.effectOutside': 'Outside the index: the graph cannot follow it further.',
  'steps.view.boundary':
    'Not entered — a boundary. Start here for its own picture, or continue through from the summary.',
  'steps.view.nothingLeaves': 'Nothing the walk follows leaves this step.',
  'steps.view.whatFrom': 'What happens from',
  'steps.view.otherNames.one': '{count} other symbol shares this name:',
  'steps.view.otherNames.many': '{count} other symbols share this name:',
  'steps.view.readAs': 'Read as:',
  'steps.view.inOrder': 'in order',
  'steps.view.inMotion': 'what it sets in motion',
  'steps.view.summary': '{steps} steps · {links} links · depth',
  'steps.view.continueThrough': 'Continue through {screens}',
  'steps.view.continueNote':
    '— otherwise another {screen} is drawn as a boundary, and is a click from being the next anchor.',
  'steps.view.lone':
    'Nothing this sets in motion is a step the picture draws — no reply, database, queue, network or other {screen} within {depth} calls. Calls between plain functions fold into the lines between steps, so a helper that only computes is drawn alone.',
  'steps.view.callersCallees': 'Its callers and callees →',
  'steps.view.orderIntro':
    'The anchor is at the top, and each row down is what happens next: a line means and then. Where the code forks both ways, a small box asks the condition once and each line out of it answers — yes, no, a case; a lone guard rides its line as WHEN. A call written inside another call’s arguments happens first — the token is signed before the reply that carries it — and an arm that answers, returns or throws simply has nothing leaving it. Click a step for its sites and the whole condition; a step is the next anchor.',
  'steps.view.treeIntro':
    'The anchor is at the top; each row down is one more step away from it. Click a step and each of its links is labelled at the far end of its line with the last condition checked before it happens; hover the line, or its row here, for the whole chain and the plumbing it travels through. A step is the next anchor, and any link opens as a Flow strip.',
  'steps.view.notDrawn': 'Not drawn:',
  'steps.view.notDrawnSteps.one': '{count} step past the picture’s size limit;',
  'steps.view.notDrawnSteps.many': '{count} steps past the picture’s size limit;',
  'steps.view.notDrawnHubs.one': '{count} walk that reached a hub;',
  'steps.view.notDrawnHubs.many': '{count} walks that reached a hub;',
  'steps.view.notDrawnChrome': '{count} into shared chrome.',
  'steps.view.mostConnected': 'Most connected',
  'steps.view.cutScreen':
    'Another {screen} — a chapter of its own. Start here (or double-click its box) to see what happens on it, or continue through {screens} from the summary.',
  'steps.view.cutComponent':
    'The event lands in a component of another screen — a picture of its own. Start here (or double-click its box) to see it, or continue through screens from the summary.',
  'steps.view.cutDepth': 'the picture’s depth',
  'steps.view.cutFan': 'more calls than the walk follows from one node',
  'steps.view.cutFolded': 'as much plumbing as it folds from one step',
  'steps.view.cutSize': 'the picture’s size',
  'steps.view.cutTail': 'The walk was cut at this step ({reason}). Start here to see on.',
  'steps.view.responseKnown':
    'One way the endpoint answers — each row below is a site that sends it, with the condition it answers under; its other outcomes are the boxes beside it.',
  'steps.view.responseUnknown':
    'Replies whose status the code does not spell out — each row below is one, with the condition it answers under.',
  'steps.view.nodeTooltipStart': 'where this picture starts; ',
  'steps.view.nodeTooltipStartHere': ' Double-click to start here.',
  'steps.view.cutDepthTip': ' More happens past the depth of this picture — start here to see it.',
  'steps.view.cutFanTip': ' It reaches more than the walk follows from one node.',
  'steps.view.cutFoldedTip': ' The walk folded as much plumbing as it allows from one step.',
  'steps.view.cutStepsTip': ' The picture reached its size limit here.',
  'steps.view.cutScreenTip': ' Another {screen} — a chapter of its own. Start here to see what happens on it.',
  'steps.view.cutComponentTip':
    ' The event lands in a component of another screen — a picture of its own. Start here to see it.',
  'steps.view.stubsLeadsTo': 'Leads to',
  'steps.view.stubsArrivesFrom': 'Arrives from',
  'steps.view.stubsTitle':
    '{dir} {label} — too far across the picture to draw as a line. Click the box to draw it.',
  'steps.view.forkTitle': '{condition} — the code forks here; each line out is one arm.',
  'steps.view.forkTitlePlain': 'The code forks here; each line out is one arm.',

  'kind.symbol': 'symbol',
  'kind.function': 'function',
  'kind.method': 'method',
  'kind.class': 'class',
  'kind.interface': 'interface',
  'kind.struct': 'struct',
  'kind.type_alias': 'type alias',
  'kind.enum': 'enum',
  'kind.enum_member': 'enum member',
  'kind.constant': 'constant',
  'kind.variable': 'variable',
  'kind.property': 'property',
  'kind.field': 'field',
  'kind.file': 'file',
  'kind.route': 'route',
  'kind.component': 'component',
  'kind.namespace': 'namespace',
  'kind.module': 'module',
  'kind.trait': 'trait',
  'kind.union': 'union',
  'kind.protocol': 'protocol',
  'kind.parameter': 'parameter',
  'kind.import': 'import',
  'kind.export': 'export',
} as const satisfies Record<string, string>;

export type MessageKey = keyof typeof en;

type MessageTable = { [K in MessageKey]: string };

const zh: MessageTable = {
  'common.cancel': '取消',
  'common.projectRoot': '项目根目录',
  'common.loading': '加载…',
  'common.driftPrefix': '在上次同步索引后已在磁盘上变更 —',
  'toast.indexUpdated': '索引已更新 · 已重新加载',

  'nav.home': 'CodeGraph 首页',
  'nav.views': '视图',
  'nav.screens': '界面',
  'nav.steps': '步骤',
  'nav.entry': '入口点',
  'nav.map': '地图',
  'nav.symbol': '符号',
  'nav.flow': '调用流',
  'nav.dead': '死代码',
  'topbar.indexedProject': '已索引项目',
  'topbar.liveUpdatesOff': '实时更新已关闭',
  'topbar.degradedTitle': '{reason} 此页面已停止自动刷新 — 同步后请重新加载页面。',
  'topbar.degraded.watchExhausted':
    '系统监视文件数已达上限，自动同步已停用。请在代码变更后运行 `codegraph sync`（或安装 git 同步钩子）来刷新图谱。',
  'topbar.degraded.rootGone':
    '被监视的项目目录已删除或移走，自动同步已停用。目录恢复后请运行 `codegraph sync` 刷新图谱。',
  'topbar.degraded.lockHeld':
    'CodeGraph 文件锁被另一个进程占用，且已超过重试上限，自动同步已停用。请在另一个写入进程结束后运行 `codegraph sync`（或安装 git 同步钩子）。',
  'topbar.degraded.syncFailed':
    'CodeGraph 自动同步已连续失败 {count} 次，自动同步已停用。最后一次错误：{error}',
  'topbar.notLive': '未实时连接',
  'topbar.notLiveTitle':
    '与 codegraph ui 的连接已断开，且不再重试。聚焦此标签页可重新连接，或重新加载页面。',
  'locale.switchToZh': '切换到中文',
  'locale.switchToEn': '切换到英文',

  'project.summary': '{nodes} 个符号 · {edges} 条边 · {files} 个文件已索引',

  'search.placeholder': '搜索符号或文件，或输入“如何从 execute 到达 getFile” — 按 / 聚焦',
  'search.label': '搜索符号和文件',
  'search.flowTitle': '调用流',
  'search.flowNote': '两者之间的调用路径，每一跳一张卡片。',
  'search.flowReadAsFlow': '作为调用流查看',
  'search.entryPointsTitle': '入口点',
  'search.entryPointsNote': '调用流的起点 — 路由、会执行代码的文件和测试。',
  'search.flowHint': '正在读取从 {from} 到 {to} 的路径。下方是这两个名称的匹配结果。',
  'search.empty': '索引中没有匹配该内容的符号或文件。',
  'search.routesTitle': '路由',
  'search.routeScreenNote': '应用中的一个界面。',
  'search.routeRequestNote': '来自外部的请求会到达这里。',
  'search.filesTitle': '会执行代码的文件',
  'search.filesNote': '文件顶层存在可执行语句 — CLI、worker 入口或脚本。',
  'search.testMeta': '覆盖 {reaches}',
  'search.testsTitle': '测试',
  'search.testsNote': '已经覆盖这些代码的测试，按覆盖范围从宽到窄排序。',
  'search.hubsTitle': '被依赖最多',
  'search.hubsNote': '改动影响会向外扩散最远的符号。',
  'search.entryEmpty':
    '此索引中没有路由、没有会执行代码的文件、没有触达外部代码的测试，也还没有被依赖的符号。',

  'palette.results': '搜索结果',
  'palette.searching': '正在搜索…',
  'palette.generated': '{name} — 工具生成',

  'entry.title': '入口点',
  'entry.intro':
    '调用流的起点 — 下面的每个列表都直接读取自图谱，而不是根据文件名猜测。打开一行可阅读代码，或使用',
  'entry.introProject':
    '在 {project} 中，调用流的起点 — 下面的每个列表都直接读取自图谱，而不是根据文件名猜测。打开一行可阅读代码，或使用',
  'entry.introSuffix': '绘制从该符号到另一个符号的路径。',
  'entry.flowChip': '调用流 ›',
  'entry.drawFlow': '绘制调用流',
  'entry.drawFlowButton': '绘制调用流',
  'entry.reachesPlaceholder': '它到达的符号',
  'entry.reachesAria': '{name} 应到达的符号',
  'entry.orPickOther': '或者在另一行点击',
  'entry.hereChip': '→ 此处',
  'entry.loadFailure': '无法读取入口点 — {reason}',
  'entry.readingGraph': '正在读取图谱…',
  'entry.section.routes': '路由',
  'entry.section.routesScreenNote': '应用中的一个界面 — 显示其路径以及负责渲染的组件。',
  'entry.section.routesRequestNote': '来自外部的请求会到达这里 — 显示 URL 以及处理它的符号。',
  'entry.section.files': '含顶层调用的文件',
  'entry.section.filesNote': '文件顶层存在可执行语句 — CLI、worker 入口或脚本。',
  'entry.section.tests': '测试',
  'entry.section.testsNote': '已经覆盖这些代码的测试，按覆盖范围从宽到窄排序。',
  'entry.section.hubs': '被依赖最多',
  'entry.section.hubsNote': '不是项目的起点 — 而是改动影响会向外扩散最远的地方。',
  'entry.empty':
    '此索引中没有路由、没有在模块级执行代码的文件、没有触达外部代码的测试，也还没有被依赖的符号。',
  'entry.notInIndex': '不在索引中',
  'entry.routeTitle': '{url} → {handler}（{file}:{line}），注册于 {routeFile}:{routeLine}',
  'entry.fileMeta': '模块级 {calls} · 到达 {reaches}',
  'entry.testMeta': '覆盖 {reaches} · {refs}',
  'entry.hubMeta': '{dependents} · {where}',
  'entry.nothingImportsSuffix': ' · 没有文件导入它',
  'entry.countOf': '{shown} / {total}',
  'entry.countOfAtLeast': '{shown} / 至少 {total}',
  'entry.frameworkJoinSep': '、',
  'entry.frameworkJoinLast': ' 与 ',
  'entry.originRoute': '路由',
  'entry.originFile': '在模块级运行',
  'entry.originTest': '测试',
  'entry.originHub': '被依赖',
  'entry.flowStartTitle': '从 {name} 开始绘制调用流',
  'entry.flowCancelTitle': '停止从此处绘制调用流',
  'entry.flowEndTitle': '绘制到达 {name} 的路径',
  'entry.showing': '显示 {shown} / {total} — 其余项在索引中，未列出。',
  'entry.showingFloored': '显示 {shown}，至少 {total} — 其余项在索引中，未列出。',

  'count.calls.one': '{count} 次调用',
  'count.calls.many': '{count} 次调用',
  'count.files.one': '{count} 个文件',
  'count.files.many': '{count} 个文件',
  'count.references.one': '{count} 处引用',
  'count.references.many': '{count} 处引用',
  'count.dependents.one': '{count} 个依赖项',
  'count.dependents.many': '{count} 个依赖项',
  'count.hops.one': '{count} 跳',
  'count.hops.many': '{count} 跳',
  'count.directDependents.one': '{count} 个直接依赖项',
  'count.directDependents.many': '{count} 个直接依赖项',
  'count.testFiles.one': '{count} 个测试文件',
  'count.testFiles.many': '{count} 个测试文件',
  'count.routes.one': '{count} 条路由',
  'count.routes.many': '{count} 条路由',
  'count.lines.one': '{count} 行',
  'count.lines.many': '{count} 行',
  'count.symbols.one': '{count} 个符号',
  'count.symbols.many': '{count} 个符号',
  'count.callers.one': '{count} 个调用者',
  'count.callers.many': '{count} 个调用者',
  'count.callees.one': '{count} 个被调用符号',
  'count.callees.many': '{count} 个被调用符号',
  'count.members.one': '{count} 个成员',
  'count.members.many': '{count} 个成员',
  'count.extractionErrors.one': '{count} 个提取错误',
  'count.extractionErrors.many': '{count} 个提取错误',
  'count.types.one': '{count} 个类型',
  'count.types.many': '{count} 个类型',
  'count.nameOnlyMatches.one': '{count} 个仅按名称匹配',
  'count.nameOnlyMatches.many': '{count} 个仅按名称匹配',
  'count.links.one': '{count} 条连线',
  'count.links.many': '{count} 条连线',
  'count.pairs.one': '{count} 对',
  'count.pairs.many': '{count} 对',
  'count.loops.one': '{count} 个循环',
  'count.loops.many': '{count} 个循环',
  'count.groups.one': '{count} 组',
  'count.groups.many': '{count} 组',
  'count.modules.one': '{count} 个模块',
  'count.modules.many': '{count} 个模块',
  'count.screens.one': '{count} 个页面',
  'count.screens.many': '{count} 个页面',
  'count.ways.one': '{count} 种方式',
  'count.ways.many': '{count} 种方式',
  'count.transitions.one': '{count} 次跳转',
  'count.transitions.many': '{count} 次跳转',
  'count.conditional.one': '{count} 个条件',
  'count.conditional.many': '{count} 个条件',
  'count.dependentsOnIt.one': '{count} 处依赖它',
  'count.dependentsOnIt.many': '{count} 处依赖它',

  'symbol.notFound': '没有此符号',
  'symbol.loadFailure': '无法加载此符号',
  'symbol.loading': '加载…',
  'symbol.aria.calledBy': '调用者',
  'symbol.aria.calls': '被调用项',
  'symbol.calls': '调用',
  'symbol.calledBy': '调用者',
  'symbol.stepUp': '← 返回上一级',
  'symbol.stepDown': '进入下一级 →',
  'symbol.sameFile': '同一文件',
  'symbol.topLevel': '{name}（顶层）',
  'symbol.exported': '已导出',
  'symbol.hub': '枢纽 · {callers}',
  'symbol.hubCount': '枢纽 · {count}',
  'symbol.hubTitle': '修改这里会影响仓库中的大量代码',
  'symbol.in': '位于',
  'symbol.creates': '创建',
  'symbol.navigatesTo': '导航到',
  'symbol.passesAsValue': '作为值传递',
  'symbol.usesType': '使用类型',
  'symbol.callsWord': '调用',
  'symbol.confidence': '置信度 {value}',
  'symbol.resolvedBy': '解析方式：{value}',
  'symbol.outsideTitle': '{name} 不在索引中 — 此处无法解析它',
  'symbol.synthesized': '推断',
  'symbol.via': '经由 {via}',
  'symbol.when': '条件：{condition}',
  'symbol.whenTitle': '该调用仅在满足此条件时运行 — 读取自当前源码',
  'symbol.synthesizedTitle': '推断边 — 解析器无法直接看到的动态分派',
  'symbol.openAt': '打开 {name} 的第 {line} 行',
  'symbol.origin': '你从这里来',
  'symbol.callerEmpty': '图谱中没有符号调用或引用此符号。',
  'symbol.callerEmptyExported':
    '图谱中没有符号调用或引用此符号 — 它已导出，因此调用者可能位于索引之外（或者它是入口点）。',
  'symbol.tests': '测试',
  'symbol.testsMeta': '· {calls}，来自 {files}',
  'symbol.uncertain': '不确定',
  'symbol.uncertainMeta': '· {matches}，置信度 < 0.6',
  'symbol.hiddenCallers': '+{count} 个调用者未显示 — 此符号的调用者多于侧栏列出的数量。',
  'symbol.hiddenCallees': '+{count} 个被调用符号未显示。',
  'symbol.outsideCalls': '+{calls} 指向索引外的符号',
  'symbol.outsideTypeRefs': '{references} 指向索引外的符号',
  'symbol.outsideCallsOnly': '+{calls} 指向索引外的符号。',
  'symbol.outsideTypeRefsOnly': '{references} 指向索引外的符号。',
  'symbol.outsideBoth': '+{calls} · {references} 指向索引外的符号。',
  'symbol.emptyContainerCalls': '{kind}本身不发起调用 — 调用来自其成员。请从大纲中打开一个成员。',
  'symbol.emptyLeafCalls': '此符号没有已解析的调用 — 它是一个叶子节点。',
  'symbol.sourceUnavailable': '此符号的源码不可用。',
  'symbol.sourceLoadError': '无法加载此段源码 — {reason}',
  'symbol.driftTooLongBefore': '索引行号范围可能已偏移，而且文件过长，无法在此替代显示该符号的主体 —',
  'symbol.driftTooLongLink': '打开其当前源码',
  'symbol.driftTooLongAfter': '。下次同步会更新。',
  'symbol.driftInline': '索引行号范围可能已偏移；正在显示文件的当前源码。下次同步会更新。',
  'symbol.test.reached': '测试已触达 · {files}，{hops}内',
  'symbol.test.noneWithin': '{hops}内没有测试触达此处',
  'symbol.test.noneDirect': '没有测试直接调用此符号',
  'symbol.test.reachedTitle': '在已搜索的调用者跳数内，没有测试文件触达此符号。',
  'symbol.test.noneTitle': '调用者搜索预算已耗尽 — 仅检查了直接调用者。',
  'symbol.relation.implements': '实现',
  'symbol.relation.extends': '继承',
  'symbol.relation.implementedBy': '实现者',
  'symbol.relation.extendedBy': '继承者',
  'symbol.relation.usesTypes': '使用类型',
  'symbol.modifier.async': '异步',
  'symbol.modifier.static': '静态',
  'symbol.modifier.abstract': '抽象',
  'symbol.modifier.private': '私有',
  'symbol.modifier.protected': '受保护',
  'symbol.modifier.internal': '内部',
  'symbol.modifier.readonly': '只读',
  'symbol.modifier.override': '重写',
  'symbol.kind.type': '类型',
  'symbol.kind.typeAlias': '类型别名',
  'symbol.members': '成员',
  'symbol.satisfies': '满足',
  'symbol.overrides': '重写',
  'symbol.overrideImplementsTitle': '声明了 {base} 要求的成员 — 按名称匹配。',
  'symbol.overrideExtendsTitle': '重新声明了 {base} 的成员 — 按名称匹配。',
  'symbol.membersTruncated': '显示 {shown} / {total} 个成员 — 打开文件可查看其余成员。',
  'symbol.sourceGapCalls': '⋯ 省略 {count} 行无调用代码',
  'symbol.sourceGapMore': '⋯ 另有 {count} 行',
  'symbol.blast.title': '影响范围',
  'symbol.blast.directDependents': '个直接依赖项',
  'symbol.blast.withinHops': '{count} 个符号在 {hops} 跳内',
  'symbol.blast.barTitle': '按索引中最宽的影响范围缩放：{hops} 跳内有 {symbols} 个符号。',
  'symbol.blast.legendDirect': '深色：直接依赖项',
  'symbol.blast.legendWithin': '浅色：{hops}跳内',
  'symbol.blast.legendScale': '按索引中最宽的影响范围缩放',
  'symbol.blast.legendEstimated': '（基于被依赖最多的 {count} 个符号估算）',
  'symbol.blast.details': '如果此处发生变化，需要重新检查什么',
  'symbol.blast.moreFiles': '+{count} 个文件',
  'symbol.blast.testsNote': '另有来自 {files} 的 {calls} — 这些测试可能捕获回归。',
  'symbol.hierarchy.title': '类型层级',
  'symbol.hierarchy.above': '上方 {count} 个',
  'symbol.hierarchy.below': '下方 {count} 个',
  'symbol.hierarchy.hint': '上方为超类型 · 下方为子类型',
  'symbol.hierarchy.matchedBy': '匹配方式：{via}',
  'symbol.hierarchy.matchedByAt': '匹配方式：{via}，记录于 {at}',
  'symbol.hierarchy.resolver': '解析器',
  'symbol.hierarchy.at': '于 {at}',
  'symbol.hierarchy.via': '经由 {via}',
  'symbol.hierarchy.resolverShort': '解析器',
  'symbol.hierarchy.moreBelow': '下方还有 {count} 个',
  'symbol.hierarchy.fold': '折叠',
  'symbol.hierarchy.more': '另有 {count} 个{noun}',
  'symbol.hierarchy.noun.subtypes': '子类型',
  'symbol.hierarchy.noun.implementations': '实现',
  'symbol.hierarchy.noun.subclasses': '子类',
  'symbol.hierarchy.polymorphic': '通过 {name} 发起的调用会分派到 {count} 个实现 — 没有单一静态目标。',
  'symbol.hierarchy.truncated': '显示 {shown} / {total} 个子类型',
  'symbol.hierarchy.deeper': '已遍历层级下方还有更深的子类型',
  'symbol.hierarchy.moreAbove': '上方还有 {count} 个超类型',

  'file.notFound': '不在索引中',
  'file.loadFailure': '无法加载此文件',
  'file.loading': '加载…',
  'file.importedBy': '被导入',
  'file.imports': '导入',
  'file.emptyImportedBy': '索引中没有内容指向此文件。它可能是入口点，或者尚无内容依赖它。',
  'file.emptyImports': '此文件没有触达索引中的其他内容 — 它不依赖图谱中的任何内容。',
  'file.generated': '生成代码',
  'file.test': '测试',
  'file.topLevelRuns': '顶层运行 {calls} —',
  'file.seeCalls': '查看它调用什么',
  'file.extractionErrors': '{errors} — 大纲可能不完整',
  'file.driftOutline': '索引行号范围可能已偏移，因此下方大纲是索引时文件的结构 —',
  'file.readCurrentSource': '读取当前源码',
  'file.driftOutlineAfter': '。下次同步会更新。',
  'file.mode.label': '文件视图模式',
  'file.mode.outline': '大纲',
  'file.mode.source': '源码',
  'file.outline.title': '大纲',
  'file.outline.sourceOrder': '按源码顺序',
  'file.outline.line': '第 {line} 行',
  'file.outline.empty': '未从此文件提取任何内容 — 它没有图谱可识别的符号，只有顶层代码，或使用了尚无提取器的语言。',
  'file.outline.truncated': '显示 {shown} / {total} 个符号。其余符号仍在索引中，只是此页面限制了绘制数量。',
  'file.outline.railTruncated': '显示 {shown} / {total} 个符号。',
  'file.rail.testsAtEnd': '列表末尾有 {files}。',
  'file.rail.outside': '索引之外',
  'file.rail.importedAt': '导入于第 {lines} 行',
  'file.rail.outsideNote': '这些是软件包和运行时模块 — 它们没有索引，因此查看器无法打开。',
  'file.rail.calledFrom': '调用自第 {lines} 行',
  'file.lengthUnknown': '长度未知',
  'file.arc.none': '此文件中没有调用会到达其中的另一个符号。',
  'file.arc.stays': '{count} 次调用停留在此文件内',
  'file.arc.stayMany': '{count} 次调用停留在此文件内',
  'file.arc.crowded': '仅显示指针所在符号参与的调用',
  'file.railNoteTitle': '每个符号对一行：此文件中的一个符号，以及它触达的一个符号。',
  'file.calls': '调用',
  'file.showing': '显示 {shown}',
  'file.outsideRefs': '{references} 位于索引之外',
  'file.driftSource': '索引行号范围可能已偏移；正在显示文件的当前源码，并关闭调用弧线、端口和侧栏 — 它们绘制自该文件已不存在的行号。下次同步会更新。',
  'file.unreadable': '无法从磁盘读取它。',
  'file.sourceUnavailable': '此文件的源码不可用。',
  'file.arc.label': '第 {fromLine} 行调用 {target}，定义位于第 {toLine} 行（{direction}）',
  'file.arc.above': '上方',
  'file.arc.below': '下方',
  'file.sourceLoadError': '无法加载此段源码 — {reason}',
  'source.tooLarge': '此文件过大，无法在此读取。',
  'source.drift': '此文件在上次索引同步后已在磁盘上变更，图谱记录的行号已不再对应它。',
  'source.unreadable': '此文件在索引中，但无法从磁盘读取。',
  'source.missingOnDisk': '此文件在索引中，但磁盘上已不存在。',
  'source.driftOmitted':
    '此文件在上次索引同步后已在磁盘上变更，索引行号范围不再可靠。为避免显示成其他符号的代码，已省略源码；下次同步后会恢复。',
  'source.driftCurrent':
    '此文件在上次索引同步后已在磁盘上变更。以下是当前源码；索引中的行号范围（符号主体、调用点、端口）已不再对应它们。下次同步会更新。',
  'source.driftCurrentEmpty':
    '此文件在上次索引同步后已在磁盘上变更，请求的行已超出它当前内容的末尾。',

  'common.rendering': '正在渲染…',
  'common.copyImage': '复制图片',
  'common.downloadSvg': '下载 SVG',
  'common.imageCopied': '图片已复制 · 可粘贴到评论中',
  'common.imageSaved': '剪贴板不可用 · 已改为保存图片',
  'common.imageError': '无法生成图片。',
  'common.imageRenderError': '无法渲染图片。',
  'common.imageCanvasError': '此浏览器无法提供 2D 画布。',
  'common.imageEncodeError': '无法编码图片。',
  'common.svgSaved': 'SVG 已保存',
  'common.fileSaveError': '无法保存文件。',
  'common.serverUnreachable': 'codegraph ui 服务没有响应。',
  'common.serverUnreachableHint':
    '它可能已停止 — 请用 `codegraph ui` 重新启动并刷新此页面。',
  'common.serverAnsweredStatus': '服务端返回了 {status}。',
  'common.cannotDrawSteps': '此查看器无法绘制步骤。',
  'common.cannotSaveTrails': '此查看器无法保存轨迹。',
  'common.cannotDeleteTrails': '此查看器无法删除轨迹。',
  'common.readOnlyViewer': '此查看器正以只读模式运行。',

  'home.nothingSelected': '未选择任何内容',
  'home.searchLead': '搜索符号或文件以开始阅读，按',
  'home.searchLeadProject': '在 {project} 中搜索符号或文件以开始阅读，按',
  'home.focusSearch': '聚焦搜索框。',
  'home.readingHelp':
    '打开任意符号后，左侧显示调用者，中间显示原始源码，右侧显示它调用的符号 — 每个被调用项都与发起调用的代码行对齐。',
  'home.whereToStart': '从哪里开始',
  'home.allEntryPoints': '所有入口点 ›',

  'trails.title': '已保存的轨迹',
  'trails.reading': '正在读取已保存的轨迹…',
  'trails.emptyBefore': '还没有已保存的轨迹。在代码中走出一条路径，然后在轨迹栏按',
  'trails.emptyAfter': '即可保存。',
  'trails.export': '导出',
  'trails.delete': '删除',
  'trails.deleteConfirm': '删除？',
  'trails.bounded': '只列出了目录中的前几条轨迹。',
  'trails.status.ok': '仍在',
  'trails.status.moved': '已移动',
  'trails.status.ambiguous': '有歧义',
  'trails.status.missing': '已消失',
  'trails.decay.missing': '已有 {hops}移动或重命名（{names}），现已不在索引中。',
  'trails.decay.ambiguousOne': '{names} 现在对应多个符号 — 已显示最接近的匹配。',
  'trails.decay.ambiguousMany': '{names} 现在对应多个符号 — 已显示最接近的匹配。',
  'trails.decay.moved': '{names} 自保存以来已移动到其他文件。',
  'trails.opens.none': '这条轨迹在当前索引中没有任何一跳能解析。',
  'trails.opens.single': '可打开{range}（共 {total} 跳）。',
  'trails.opens.range': '可打开{range}（共 {total} 跳）。',
  'trails.openHop': '第 {from} 跳',
  'trails.openRange': '第 {from}–{to} 跳',
  'trails.savedAt': ' — 保存于 {date}',
  'trails.nameProblemEmpty': '请为这条轨迹命名。',
  'trails.nameProblemTooLong': '名称过长（最多 {max} 个字符）。',
  'trails.nameListSep': '、',
  'trails.nameListAnd': ' 与 ',
  'trails.nameListMore': '，其余 {count} 个',
  'trailbar.label': '轨迹',
  'trailbar.empty': '在右侧进入被调用项，或在左侧回到调用者 — 轨迹会记录这条路径。',
  'trailbar.arrowUp': '返回到调用者',
  'trailbar.arrowDown': '进入被调用项',
  'trailbar.arrowJump': '跳到此处',
  'trailbar.readAsFlow': '作为调用流查看',
  'trailbar.saveTrail': '保存轨迹',
  'trailbar.clear': '清空',
  'trailbar.nameLabel': '为轨迹命名',
  'trailbar.namePlaceholder': '例如：请求如何到达处理函数',
  'trailbar.saving': '正在保存…',
  'trailbar.replace': '替换',
  'trailbar.save': '保存',
  'trailbar.replacesHint': '将替换同名的已保存轨迹。',
  'trailbar.savedTo': '{hops} · 保存至 {directory}',
  'trailbar.toastSaved': '已保存轨迹 · {name}',
  'trailbar.toastReplaced': '已替换轨迹 · {name}',

  'notFound.title': '没有此视图',
  'notFound.message': '不对应任何视图。请尝试',
  'notFound.theStart': '返回首页',
  'notFound.period': '。',

  'flow.endCapLead': '图谱到此为止。',
  'flow.endCapRuntime': '{name} 在运行时决定下一次调用。',
  'flow.endCapLast': '{name} 是这条路径上的最后一个符号。',
  'flow.endCapRuntimeKey': '键是运行时值',
  'flow.endCapMoreSites.one': '这里还有 +{count} 个同类位置',
  'flow.endCapMoreSites.many': '这里还有 +{count} 个同类位置',
  'flow.endCapSiteHeadline': '{label}，第 {line} 行',
  'flow.endCapCandidates.one': '{count} 个候选目标 ›',
  'flow.endCapCandidates.many': '{count} 个候选目标 ›',
  'flow.endCapQuiet': '函数体中没有检测到动态分派位置，因此这里无法解释路径为何中断。',
  'flow.endCapUncertainHeading.one': '{count} 个仅按名称匹配未继续追踪（置信度 < 0.6）',
  'flow.endCapUncertainHeading.many': '{count} 个仅按名称匹配未继续追踪（置信度 < 0.6）',
  'flow.endCapFurther.one': '它还有 {count} 个已解析调用，这条路径不需要。',
  'flow.endCapFurther.many': '它还有 {count} 个已解析调用，这条路径不需要。',
  'flow.endCapMissed': '从未到达 {names}…',
  'flow.endCapMissedDone': '从未到达 {names}。',
  'flow.endCapTooGeneric': '键 `{key}` 过于通用，无法筛出候选（{count}+ 个匹配）',
  'flow.boundary.computed-call': '计算成员调用',
  'flow.boundary.dynamic-import': '动态导入',
  'flow.boundary.ruby-send': 'send 分派',
  'flow.boundary.php-dynamic': '动态调用',
  'flow.boundary.reflection': '反射分派',
  'flow.boundary.proxy-reflect': 'Proxy/Reflect 分派',
  'flow.boundary.typed-bus': '类型化消息分派',
  'flow.boundary.var-key-dispatch': '字符串键分派（运行时键）',
  'flow.boundary.selector': 'selector 分派',
  'flow.boundary.getattr-call': 'getattr 分派',
  'flow.boundary.getattr-assign': 'getattr 分派（先赋值，稍后调用）',
  'flow.mechanism.callback': '回调',
  'flow.mechanism.react-render': 'React 重新渲染',
  'flow.mechanism.interface-impl': '接口实现',
  'flow.mechanism.express-mount': 'Express 挂载',
  'flow.mechanism.elysia-use': 'Elysia 插件',
  'flow.mechanism.event-emitter': '事件发射器',
  'flow.mechanism.jsx-child': 'JSX 子组件',
  'flow.mechanism.native-event': '原生事件',
  'flow.mechanism.queue': '队列',
  'flow.mechanism.typed-bus': '类型化总线',
  'flow.viaMechanism': '经由 {mechanism}',
  'flow.registeredAt': '注册于 {at}',
  'flow.calledBy': '由以下符号调用',
  'flow.edge.calls': '调用',
  'flow.edge.imports': '导入',
  'flow.edge.exports': '导出',
  'flow.edge.references': '引用',
  'flow.edge.type_of': '类型属于',
  'flow.edge.returns': '返回',
  'flow.edge.instantiates': '实例化',
  'flow.edge.overrides': '重写',
  'flow.edge.decorates': '装饰',
  'flow.edge.navigates': '导航',
  'flow.edge.extends': '继承',
  'flow.edge.implements': '实现',
  'flow.edge.contains': '包含',
  'flow.endOfStaticPath': '静态路径终点',
  'flow.line': '第 {line} 行',
  'flow.key': '键',
  'flow.card.callsHere': '{name} 在此调用 {target}',
  'flow.card.calls': '调用 {target}',
  'flow.card.drift': '上次索引同步后磁盘内容已变化 — 不显示源码。',
  'flow.card.unreadable': '此文件在索引中，但无法读取。',
  'flow.card.noSource': '源码不在当前切片或索引中。',
  'flow.title': '调用流',
  'flow.chooserAria': '选择要绘制的路径',
  'flow.allPaths': '全部 {count} 条路径',
  'flow.noteTrail': '你的轨迹，按调用流读取：每张卡片都打开在带你走到下一步的那一行。',
  'flow.notePartial':
    '没有静态路径连接它们。卡片显示查找停止的位置 — 一个在运行时决定目标的调用 — 终点卡片会说明形式、键以及可能的调用目标。',
  'flow.noteDirected':
    '每张卡片都是图谱记录的调用。虚线表示源码中看不到的跳转 — 回调、接口、重新渲染 — 并注明接入位置。',
  'flow.noteLongest': '你命名的符号之间最长的调用路径，与 codegraph_explore 首选的路径一致。',
  'flow.exportAll': '全部 {count} 条路径',
  'flow.exportFlow': '调用流',
  'flow.exportEmpty': '还没有可导出的调用流。',
  'flow.errorTitle': '无法构建调用流',
  'flow.loading': '正在沿调用追踪…',
  'flow.emptyTitle': '暂时没有可追踪的路径',
  'flow.emptyHelpBefore': '在搜索框中请求一条路径 — 例如“如何从 execute 到达 getFile”，或输入',
  'flow.emptyHelpAfter': '— 也可以走出一条轨迹并以调用流查看。',
  'flow.noPathTitle': '两者之间没有路径',
  'flow.asked': '请求：{from} 到 {to}。',
  'flow.ambiguousCount': '对应 {count} 个定义。',
  'flow.ambiguousChosen': '这条路径经过 {file}:{line} 中的定义。',
  'flow.ambiguousNone': '它们都不在这条路径上。',
  'flow.unresolved': '在索引中不存在。',
  'flow.reason.unresolved': '索引中不存在 {names}。',
  'flow.reason.noDirectedPath':
    '{maxHops} 跳内没有调用链能从 {from} 到达 {to}。路径可能经过动态分派（回调、注册表或反射调用），没有静态边记录它们。',
  'flow.reason.tooFewSymbols': '请至少命名两个符号：调用流是它们之间的路径。',
  'flow.reason.notConnected': '这些符号之间没有直接调用，也没有经过一个中间符号的调用。',
  'flow.reason.trailGone':
    '这条轨迹上的符号都已不在索引中。请重新索引，或开始一条新轨迹。',

  'map.layer.entry': '入口',
  'map.layer.foundations': '基础层 — 不依赖下方任何内容',
  'map.island': '没有内容依赖它',
  'map.key.title': '图例',
  'map.key.module': '模块 — 一个目录，包含其中的符号和文件',
  'map.key.weight':
    '底部横条表示有多少内容依赖它 — 其他位置直接引用它的文件数，相对于当前最常被依赖的模块。计数显示在方框上',
  'map.key.depends': '依赖 — 上方方框调用、导入、继承或引用下方方框中的类型。连线越粗引用越多',
  'map.key.dependsFallback': '；这里用于分层的导入边太少，因此改用原始计数',
  'map.key.back': '反向指向上方 — 互为依赖中较弱的一半，或没有导入、声明类型支撑的连线。只有选中相关模块时才显示',
  'map.key.axis': '顶部 / 底部',
  'map.key.axisNote': '模块位于它所依赖内容的上方一层，因此入口在顶部，基础层（不依赖下方任何内容）在底部',
  'map.key.selected': '选中：点击模块可显示其连线和文件；与它相隔超过一跳的内容会淡化',
  'map.key.island': '索引中没有连线指向这里 — 可能是脚本、工作流或未被引用的角落',
  'map.key.test': '超过一半的文件是测试；除非开启测试，否则隐藏',
  'map.key.generated': '其中所有文件均为工具生成 — 并非手写，也无需手动修改',
  'map.key.hidden': '隐藏 {count} 条',
  'map.key.hiddenNote':
    '引用数少于 {minWeight} 的连线会在选中相关模块时显示，以免弱关联被画成依赖',
  'map.tooltip.module': '{label} — {meta}',
  'map.tooltip.select': '选择 {label}',
  'map.edge.calls': '调用',
  'map.edge.imports': '导入',
  'map.edge.references': '引用',
  'map.edge.instantiates': '实例化',
  'map.edge.extends': '继承',
  'map.edge.implements': '实现',
  'map.edge.navigates': '导航',

  'screens.originOnScreens': '出现在 {screens}',
  'screens.edgeWays': '{ways}',
  'screens.edgeWaysConditional': '{ways} · {conditional}',
  'screens.tooltip.origin': '{label} — 会发起导航，但此路径中没有任何页面到达它。位于 {sub}。',
  'screens.tooltip.screen': '{label} — 由 {sub} 渲染',
  'screens.tooltip.entry': '。这是入口页面。',
  'screens.tooltip.unreached': '。图谱中没有任何从入口出发的跳转能到达它。',
  'screens.tooltip.open': ' 双击查看这里发生什么。',
  'screens.errorTitle': '无法读取界面',
  'screens.loading': '正在读取页面和跳转…',
  'screens.unroutedTitle': '此图谱中没有页面导航',
  'screens.unroutedNoRoutes':
    '此视图绘制 UI 框架绑定到组件的路由，以及到达这些组件的导航调用。索引中既没有路由也没有页面之间的导航 — 它可能不是带页面的应用，或者其路由器尚未被 CodeGraph 支持。',
  'screens.unroutedHasRoutes':
    '此视图绘制 UI 框架绑定到组件的路由，以及到达这些组件的导航调用。索引中有路由，但页面之间没有导航 — 它可能不是带页面的应用，或者其路由器尚未被 CodeGraph 支持。',
  'screens.key.title': '图例',
  'screens.key.transition': '跳转 — 目标在调用处写明',
  'screens.key.inferred': '目标由辅助函数的返回值推断',
  'screens.key.back':
    '沿画布向上返回 — 从方框顶部离开，到达另一个方框底部',
  'screens.key.label':
    '跳转前检查的最后一个条件，显示在所选页面连线的另一端页面旁；← 表示在此到达。空 = 总是',
  'screens.key.screen': '页面 — 其路径以及负责渲染的组件',
  'screens.key.entry': '入口页面；每向下一行就多一次跳转',
  'screens.key.origin':
    '不是页面：共享界面框架，或没有页面能到达的触发器 — 位于它打开的页面上方一行',
  'screens.key.unreached': '从入口出发没有任何跳转能到达它（底部区域）',
  'screens.tip.ways': '{count} 种方式',
  'screens.tip.via': '经由 {via}',
  'screens.tip.more': '另有 +{count} 个',
  'screens.side.origin': '从任何页面之外发起导航',
  'screens.side.happens': '这里发生什么 →',
  'screens.side.clear': '清除',
  'screens.side.hidden.one':
    '有 {count} 个条件因空间不足未画在图上 — 悬停下方一行可在对应连线上查看。',
  'screens.side.hidden.many':
    '有 {count} 个条件因空间不足未画在图上 — 悬停下方一行可在各自连线上查看。',
  'screens.side.opensFrom': '来自',
  'screens.side.goesTo': '前往',
  'screens.side.entryHint': '这是入口页面 — 应用从这里开始。',
  'screens.side.nothingReaches': '图谱中没有任何内容导航到这里。',
  'screens.side.navigationLeaves': '此页面没有发起任何导航。',
  'screens.side.via': '经由 {via}',
  'screens.side.ways': '{count} 种方式',
  'screens.side.name': '页面',
  'screens.side.summary': '{screens} 个页面 · {transitions} 次跳转',
  'screens.side.summaryTriggered':
    '{screens} 个页面 · {transitions} 次跳转 · {origins} 个从页面之外触发。',
  'screens.side.summaryTriggeredPlain':
    '{screens} 个页面 · {transitions} 次跳转 · {origins} 个从页面之外触发',
  'screens.side.intro':
    '入口页面位于顶部，每向下一行就离它多一次跳转。点击页面后，每条跳转都会在其连线远端（目标页面或来源页面旁）标出跳转前检查的最后一个条件；悬停连线或下方对应行，可查看完整条件链及途经的调用。',
  'screens.side.legend':
    '实线：目标在调用处写明。灰色虚线：目标由辅助函数的返回值推断而来。强调色虚线：沿画布返回的跳转，绕方框绘制而非穿过方框。虚线方框：不是页面的触发器 — 共享界面框架，或没有任何页面渲染链能到达的代码。',
  'screens.side.unreached.one':
    '底部区域有 {count} 个页面：图谱中没有任何从入口出发的跳转能到达它 — 可能由图谱看不到的内容打开（例如布局初始路由、深链接），或未被使用。',
  'screens.side.unreached.many':
    '底部区域有 {count} 个页面：图谱中没有任何从入口出发的跳转能到达它们 — 可能由图谱看不到的内容打开（例如布局初始路由、深链接），或未被使用。',
  'screens.side.dropped.one':
    '有 {count} 次导航无法归属：回溯到页面时遇到了枢纽节点。',
  'screens.side.dropped.many':
    '有 {count} 次导航无法归属：回溯到页面时遇到了枢纽节点。',
  'screens.side.mostConnected': '连接最多',

  'condition.when': '当',
  'condition.and': '且',
  'condition.or': '或',
  'condition.not': '非',
  'condition.always': '总是',

  'program.viaHelper': '经由辅助函数',
  'program.via': '经由 {name}',
  'program.againAgain': '反复执行',
  'program.foreachItem': '逐项处理',
  'program.foreachBy': '逐项处理 {by}',
  'program.againWhile': '在 {by} 为真时重复',
  'program.later': '稍后',
  'program.laterBy': '稍后 · {by}',
  'program.together': '同时',
  'program.togetherBy': '同时 · {by}',

  'steps.kind.endpoint.one': '端点',
  'steps.kind.endpoint.many': '端点',
  'steps.kind.page.one': '页面',
  'steps.kind.page.many': '页面',
  'steps.kind.screen.one': '界面',
  'steps.kind.screen.many': '界面',
  'steps.kind.handler.one': '处理函数',
  'steps.kind.handler.many': '处理函数',
  'steps.kind.serverCall.one': '调用服务端',
  'steps.kind.serverCall.many': '调用服务端',
  'steps.kind.nativeCall.one': '调用原生代码',
  'steps.kind.nativeCall.many': '调用原生代码',
  'steps.kind.tierCall.one': '调用其他层',
  'steps.kind.tierCall.many': '调用其他层',
  'steps.kind.nativeEvent.one': '原生事件',
  'steps.kind.nativeEvent.many': '原生事件',
  'steps.kind.serverEvent.one': '来自服务端',
  'steps.kind.serverEvent.many': '来自服务端',
  'steps.kind.queueEvent.one': '来自队列或总线',
  'steps.kind.queueEvent.many': '来自队列或总线',
  'steps.kind.dataCall.one': '数据调用',
  'steps.kind.dataCall.many': '数据调用',
  'steps.kind.storeAction.one': '状态操作',
  'steps.kind.storeAction.many': '状态操作',
  'steps.kind.outside.one': '索引之外',
  'steps.kind.outside.many': '索引之外',
  'steps.kind.start.one': '起点',
  'steps.kind.start.many': '起点',
  'steps.trigger.after': ' · 之后 {after}',
  'steps.trigger.pageLoad': '页面加载',
  'steps.sub.native': '原生',
  'steps.sub.server': '服务端',
  'steps.sub.anotherTier': '其他层',
  'steps.sub.data': '数据',
  'steps.sub.store': '状态存储',
  'steps.sub.handler': '处理函数',
  'steps.arm.yes': '是',
  'steps.arm.no': '否',
  'steps.arm.else': '其他',

  'dead.caveat': '索引中没有静态引用 — 仍可能被动态使用。',
  'dead.nothing': '此列表为空。',
  'dead.headlineFull': '{symbols}，位于 {files} · {lines}',
  'dead.headlineTruncated': '{shown} / {total} 个符号，位于 {files} · {lines}',
  'dead.scale':
    '此索引中有 {candidates} 个符号完全没有入向引用；其中 {excluded} 个未列入此列表。',
  'dead.unreachableMembers.one': '{count} 个成员随之不可达',
  'dead.unreachableMembers.many': '{count} 个成员随之不可达',
  'dead.generated': '生成代码',
  'dead.exclusion.tests': '{count} 个位于测试文件',
  'dead.exclusion.generated': '{count} 个位于生成文件',
  'dead.exclusion.exported':
    '{count} 个已导出、声明在头文件中，或合并进库/全局类型',
  'dead.exclusion.exportsUnknown': '{count} 个位于此索引不记录导出的语言中',
  'dead.exclusion.declarations': '{count} 个为抽象声明，或声明在接口上',
  'dead.exclusion.decorated': '{count} 个带有装饰器，框架会注册它们',
  'dead.exclusion.overriding': '{count} 个重写了上层声明的成员',
  'dead.exclusion.hooks': '{count} 个框架钩子，由跳过接口的类按名称调用',
  'dead.exclusion.implicit': '{count} 个的名称由语言自身调用',
  'dead.exclusion.vendored': '{count} 个位于 vendored 目录',
  'dead.exclusion.testScope': '{count} 个位于测试模块中',
  'dead.exclusion.markup': '{count} 个位于组件文件中，标记可能以索引看不到的方式引用它们',
  'dead.exclusion.unreachableFile': '{count} 个位于没有任何内容可达的文件中 — 即地图上的孤岛',
  'dead.exclusion.unresolvedName': '{count} 个与索引中某处未解析的名称同名',
  'dead.exclusion.ambiguousName': '{count} 个与一个确实被引用的符号同名',
  'dead.exclusion.mentioned': '{count} 个在能到达它们的文件中出现不止一次',
  'dead.exclusion.unreadable': '{count} 个位于无法读取的文件中',
  'dead.exclusion.nested': '{count} 个已折叠进此列表中的容器',
  'dead.emptyReferenced': '此索引中的每个符号都被引用。没有可显示的内容。',
  'dead.emptyAllExported':
    '{count} 个没有入向引用的符号都有继续可达的理由 — 请查看下方排除列表。',
  'dead.emptyExcluded':
    '所有 {count} 个没有入向引用的符号要么可从本仓库之外到达，要么因下列原因被排除。开启“包含已导出”可查看索引无法检查的部分。',
  'dead.title': '死代码',
  'dead.intro':
    '此索引中没有任何导入、调用或引用能到达的符号，按规模从大到小排序。下方内容是图谱能看到的部分；列表下的说明是它看不到的部分。',
  'dead.toggle.internal': '仅内部',
  'dead.toggle.exported': '包含已导出',
  'dead.toggle.toInternalTitle': '返回外部也无法导入的符号列表',
  'dead.toggle.toExportedTitle':
    '同时列出本仓库之外可能导入的符号 — 索引无法检查这些',
  'dead.failure': '无法读取列表 — {reason}',
  'dead.failureUnknown': '无法读取列表。',
  'dead.loading': '正在读取图谱…',
  'dead.warn':
    '此列表包含已导出符号。本仓库中没有内容引用它们，但外部代码可能引用 — 例如发布的软件包、其他服务、脚本。请逐项核实后再处理。',
  'dead.exportedChip': '已导出',
  'dead.moreMembers': '另有 +{count} 个',
  'dead.notCorroborated':
    '这些行未与可能到达它们的文件文本核对，因此提取器未记录的引用不会被发现。',
  'dead.bounded': '扫描在达到上限时停止 — 此索引中未引用符号的数量超过已检查范围。',
  'dead.truncated': '显示 {shown} / {total} — 其余符号在索引中，未列入此列表。',

  'map.errorTitle': '无法构建地图',
  'map.loading': '正在按模块聚合图谱…',
  'map.emptyTitle': '这里没有可绘制的内容',
  'map.emptyBody': '此根目录下没有已索引的文件。请在右侧选择其他根目录。',
  'map.emptyBodyNoTests':
    '此根目录下没有已索引的文件，或其中所有模块都是测试代码。请在右侧选择其他根目录。',
  'map.captionProject': '{project} · {modules}',
  'map.captionSelected': '{base} · 已选中 {selected}',
  'map.projectFallback': '项目',
  'map.exportEmpty': '还没有可导出的地图。',
  'map.tip.edges.one': '{count} 条边',
  'map.tip.edges.many': '{count} 条边',
  'map.tip.declared': '其中 {count} 条经由导入或声明类型',
  'map.tip.declaredLong': '{base}。其中 {declared} 经由导入或声明类型。',
  'map.side.title': '架构地图',
  'map.side.intro':
    '此图由图谱推导，而非手工绘制：每个模块位于其所依赖模块的上方一层，因此从上到下阅读即沿依赖方向。连线粗细表示跨过该连线的调用、导入和类型引用数量。',
  'map.side.showing': '显示',
  'map.side.grouping': '分组方式',
  'map.side.autoDepth': '自动 — {depth}',
  'map.side.depth.one': '顶层文件夹',
  'map.side.depth.many': '{count} 层文件夹',
  'map.side.includeTests': '包含测试模块',
  'map.side.thin.one':
    '{links} 的引用数少于 {min}，将在选中其涉及的模块时显示。',
  'map.side.thin.many':
    '{links} 的引用数少于 {min}，将在选中其涉及的模块时显示。',
  'map.side.declared':
    '分层使用 {total} 条连线中的 {declared} 条，这些连线背后有导入、限定名、继承子句或带类型的接收者。仅按名称匹配仍计入连线粗细，但不决定上下顺序。',
  'map.side.raw':
    '这里带有导入或声明类型的连线太少，因此分层改用原始引用计数。两个无关模块共用的名称可能改变方框位置。',
  'map.side.uncertain.one':
    '置信度低于 {below} 的 {refs} 已从此页所有计数中排除 — 它只是仅按名称的猜测。',
  'map.side.uncertain.many':
    '置信度低于 {below} 的 {refs} 已从此页所有计数中排除 — 它们只是仅按名称的猜测。',
  'map.side.mutual': '相互依赖',
  'map.side.mutualNote': '{pairs} — 较轻方向，选中时显示为虚线',
  'map.side.backRefs.one': '{count} 条反向引用',
  'map.side.backRefs.many': '{count} 条反向引用',
  'map.side.more': '另有 +{count} 个',
  'map.side.cycles': '依赖环',
  'map.side.cyclesNote': '包含三个或更多模块的环：{loops}',
  'map.side.circular': '文件间的循环导入',
  'map.side.groups': '{groups}',
  'map.side.filesInGroup': '{count} 个文件 ·',
  'map.side.moreFiles': '此组另有 +{count} 个文件',
  'map.side.moreGroups': '另有 +{count} 组',
  'map.side.clear': '清除',
  'map.side.genAll': '全部为工具生成',
  'map.side.genPart': '{count} 个为工具生成',
  'map.side.symbolsInFiles': '{symbols}，位于 {files}',
  'map.side.generatedTitle': '{file} — 工具生成',
  'map.side.reach':
    '外部 {files}，跨越 {modules}，直接引用它 — 这是变更此处时必须检查的最低范围，也是方框底部横条的含义。',
  'map.side.island':
    '索引中没有任何内容依赖此模块 — 没有导入、调用或引用进入它。它可能是入口点，或通过图谱看不到的方式到达。',
  'map.side.dependsOn': '依赖于',
  'map.side.dependedOnBy': '被依赖于',
  'map.side.files': '文件',
  'map.side.noneFiles': '此模块在索引中没有文件',
  'map.side.hint':
    '悬停连线可查看跨过它的内容 — 按类型统计的数量及权重背后的符号对。点击模块可单独显示其连线并列出文件。',
  'map.side.nothing': '无',
  'map.node.titleSymbols': '{id} — {files} 中的 {symbols}',
  'map.node.titleDependents': '。外部 {files}，跨越 {modules}，引用它。',
  'map.node.titleIsland': '。索引中没有任何内容依赖它。',
  'map.node.titleGenerated': '。其中所有文件均为工具生成。',

  'steps.key.title': '图例',
  'steps.key.noLine': '无连线',
  'steps.key.regionName': '名称',
  'steps.key.anchor.order': '画面起点；下方按代码自身的顺序展示它执行什么',
  'steps.key.anchor.regions':
    '画面起点；下方是 {screen} 的各个区域，每个区域展示其中发生的事',
  'steps.key.anchor.tree': '画面起点；每向下一行就多一步距离',
  'steps.key.region':
    '一个区域 — 负责其线下方方框的组件，方框位于它触发内容的上方。从起点连入每个区域的一条线代表 {screen} 的整个扇出；其他连线按实际去向绘制',
  'steps.key.regionNoLine':
    '没有任何连线指向的方框是该区域自身的行为 — 在渲染或挂载时运行，或由内联绑定写出。选中它及其触发内容后，从 {screen} 连来的线会亮起',
  'steps.key.stub':
    '方框通向或到达的内容；当两者相距太远无法沿连线追踪时，用方框下的文字说明（← 表示到达）。选中该方框后会画出它的所有真实连线',
  'steps.key.endpoint':
    '端点 — 其动词和路径 — 或处理函数：由请求、任务、事件或计划触发；连线说明是哪一种',
  'steps.key.apiCross':
    '代码跨越层次：调用另一服务或向队列放入任务（⇢），或任务、事件、消息到达（⇠）',
  'steps.key.dataCall': '数据调用 — 状态存储或状态文件中的函数',
  'steps.key.apiEffect':
    '离开索引的调用：数据库、响应、队列、邮件、支付、缓存、认证、网络',
  'steps.key.page':
    '页面、端点或处理函数 — 由事件、请求或页面加载触发的函数；连线说明是哪一种',
  'steps.key.webCross':
    '代码跨到服务端（⇢ 请求、服务端操作），或从服务端返回（⇠ 推送、流）',
  'steps.key.storeAction': '状态操作 — 状态文件中的函数',
  'steps.key.webEffect':
    '离开索引的调用：网络、数据库、响应、存储、队列、邮件',
  'steps.key.screen':
    '页面，或处理函数 — 由点击、选项、监听器触发的函数；连线说明事件',
  'steps.key.nativeCross':
    '代码跨入原生（⇢ 桥接调用），或从原生返回（⇠ 事件）',
  'steps.key.appEffect': '离开索引的调用：网络、存储、设备、遥测',
  'steps.key.then':
    '然后 — 另一端的步骤在此之后发生；两者之间的连接逻辑折叠进连线',
  'steps.key.fork':
    '两条路径都绘出的决策：方框询问一次条件，每条线回答一个分支 — 是、否、某个 case。回答或离开的分支在此结束',
  'steps.key.guard':
    '单个守卫 — 提前退出，或只绘出一侧的 if：另一端步骤发生所需的条件。无标签 = 无论哪种方式都会发生',
  'steps.key.plumbing':
    '写在辅助函数中，绘在调用它的位置；later 表示返回后运行，together 表示立即开始，for each 表示重复',
  'steps.key.synth': '由推断跳转建立（事件通道、回调、辅助函数返回值）',
  'steps.key.cut':
    '未进入：另一个 {screen}（独立章节），或遍历达到上限 — 从这里开始可继续查看',
  'steps.key.leads': '通向 — 两者之间的连接逻辑折叠进连线',
  'steps.key.back':
    '沿画布向上返回 — 从方框顶部离开，到达另一个方框底部',
  'steps.key.decision':
    '方框内的决策，两条路径都绘出：条件在方框下说一次，每条线回答一个分支 — 是、否、某个 case。这些是选中任何内容前唯一带标签的连线',
  'steps.key.label':
    '步骤前检查的最后一个条件，显示在所选步骤连线的另一端方框旁；← 表示在此到达。无 = 总是',
  'steps.key.otherScreen':
    '未进入：另一个界面（独立章节），或遍历达到上限 — 从这里开始可继续查看',

  'steps.view.unsupportedTitle': '此查看器无法绘制步骤',
  'steps.view.unsupportedBody':
    '宿主机尚未接入步骤查询。页面和调用流视图仍可使用。',
  'steps.view.chooserTitle': '从哪里开始发生什么？',
  'steps.view.chooserRoutes':
    '选择一个端点，此视图会绘出它触发的一切 — 处理函数及其之前运行的代码、对数据库、队列、其他服务的调用，以及它能发送的每个响应 — 每步一个方框，每条去向一条箭头，每条箭头上标注发生所需条件。也可以搜索符号并选择“这里发生什么”。',
  'steps.view.chooserScreens':
    '选择一个页面，此视图会绘出它触发的一切 — 处理函数、跨入原生代码的调用、返回的事件、写入的状态、离开应用的请求 — 每步一个方框，每条去向一条箭头，每条箭头上标注发生所需条件。也可以搜索符号并选择“这里发生什么”。',
  'steps.view.readingScreens': '正在读取页面…',
  'steps.view.readingEndpoints': '正在读取端点…',
  'steps.view.none':
    '此图谱中没有页面或端点。请从搜索框打开一个符号并选择“这里发生什么”，或直接通过 #/steps?symbol=<name> 链接到这里。',
  'steps.view.errorTitle': '无法读取步骤',
  'steps.view.loading': '正在从锚点开始遍历…',
  'steps.view.noBodyTitle': '此符号没有可按顺序阅读的主体',
  'steps.view.noBodyBody':
    '画面中的内容并非写在此符号内部 — 页面渲染会在事件发生时触发的处理函数，它们之间没有先后顺序。请改为查看它触发的内容。',
  'steps.view.noBodyLink': '查看它触发什么 →',
  'steps.view.firesFrom': '触发来源',
  'steps.view.in': '位于 {where}',
  'steps.view.inside': '位于 {where}(…) 内部',
  'steps.view.via': '经由 {via}',
  'steps.view.ways': '{count} 种方式',
  'steps.view.more': '另有 +{count} 个',
  'steps.view.startHere': '从这里开始 →',
  'steps.view.whereStarts': '画面起点',
  'steps.view.line': '第 {line} 行',
  'steps.view.clear': '清除',
  'steps.view.hidden.one':
    '有 {count} 个条件因空间不足未画在图上 — 悬停下方一行可在对应连线上查看。',
  'steps.view.hidden.many':
    '有 {count} 个条件因空间不足未画在图上 — 悬停下方一行可在各自连线上查看。',
  'steps.view.arrivesFrom': '来自',
  'steps.view.leadsTo': '通向',
  'steps.view.anchorHint': '锚点 — 画面从这里开始。',
  'steps.view.nothingLeads': '画面中没有任何内容通向这里。',
  'steps.view.openFlow': '作为调用流打开 →',
  'steps.view.effectOutside': '索引之外：图谱无法继续追踪。',
  'steps.view.boundary':
    '未进入 — 边界。从这里开始可查看其自身画面，或从摘要继续进入。',
  'steps.view.nothingLeaves': '遍历不会离开此步骤。',
  'steps.view.whatFrom': '什么从这里发生',
  'steps.view.otherNames.one': '另有 {count} 个符号同名：',
  'steps.view.otherNames.many': '另有 {count} 个符号同名：',
  'steps.view.readAs': '查看方式：',
  'steps.view.inOrder': '按顺序',
  'steps.view.inMotion': '它触发什么',
  'steps.view.summary': '{steps} 步 · {links} 条连线 · 深度',
  'steps.view.continueThrough': '继续经过 {screens}',
  'steps.view.continueNote': '否则另一个 {screen} 会被画成边界，点击即可成为下一个锚点。',
  'steps.view.lone':
    '它触发的内容中没有画面会画出的步骤 — 在 {depth} 次调用内没有响应、数据库、队列、网络或其他 {screen}。普通函数之间的调用会折叠进步骤间的连线，因此只做计算的辅助函数会单独绘制。',
  'steps.view.callersCallees': '它的调用者和被调用项 →',
  'steps.view.orderIntro':
    '锚点在顶部，每向下一行就是下一步发生的事：连线表示“然后”。当代码向两侧分叉时，小方框询问一次条件，每条线回答一个分支 — 是、否、某个 case；单个守卫以“当”标在连线上。写在另一调用参数中的调用先发生 — 先签发令牌，再构造携带它的响应 — 而回答、返回或抛出的分支不会有任何连线离开。点击步骤可查看其调用位置和完整条件；步骤也可成为下一个锚点。',
  'steps.view.treeIntro':
    '锚点在顶部；每向下一行就离它多一步。点击步骤后，每条连线会在远端标注步骤发生前检查的最后一个条件；悬停连线或下方对应行可查看完整条件链及途经的连接逻辑。步骤可成为下一个锚点，任何连线都可作为调用流打开。',
  'steps.view.notDrawn': '未绘制：',
  'steps.view.notDrawnSteps.one': '超过画面大小上限的 {count} 个步骤；',
  'steps.view.notDrawnSteps.many': '超过画面大小上限的 {count} 个步骤；',
  'steps.view.notDrawnHubs.one': '到达枢纽的 {count} 次遍历；',
  'steps.view.notDrawnHubs.many': '到达枢纽的 {count} 次遍历；',
  'steps.view.notDrawnChrome': '{count} 个进入共享界面框架。',
  'steps.view.mostConnected': '连接最多',
  'steps.view.cutScreen':
    '另一个 {screen} — 独立章节。从这里开始（或双击方框）查看其中发生的事，或从摘要继续经过 {screens}。',
  'steps.view.cutComponent':
    '事件落到另一个页面的组件中 — 这是独立画面。从这里开始（或双击方框）查看，或从摘要继续经过各页面。',
  'steps.view.cutDepth': '画面深度',
  'steps.view.cutFan': '单个节点可跟随的调用数更多',
  'steps.view.cutFolded': '单个步骤可折叠的连接逻辑已达上限',
  'steps.view.cutSize': '画面大小',
  'steps.view.cutTail': '遍历在此步骤被截断（{reason}）。从这里开始可继续查看。',
  'steps.view.responseKnown':
    '端点的一种响应方式 — 下方每行是一个发送该响应的位置及其响应条件；其他结果在旁边的方框中。',
  'steps.view.responseUnknown':
    '代码未明确写出的响应状态 — 下方每行是一个响应及其响应条件。',
  'steps.view.nodeTooltipStart': '这是画面起点；',
  'steps.view.nodeTooltipStartHere': ' 双击可从这里开始。',
  'steps.view.cutDepthTip': ' 画面深度之外还有更多内容 — 从这里开始查看。',
  'steps.view.cutFanTip': ' 单个节点可达的调用多于遍历所跟随的调用。',
  'steps.view.cutFoldedTip': ' 遍历从一个步骤折叠的连接逻辑已达上限。',
  'steps.view.cutStepsTip': ' 画面在这里达到大小上限。',
  'steps.view.cutScreenTip': ' 另一个 {screen} — 独立章节。从这里开始查看其中发生的事。',
  'steps.view.cutComponentTip': ' 事件落到另一个页面的组件中 — 这里有独立画面。从这里开始查看。',
  'steps.view.stubsLeadsTo': '通向',
  'steps.view.stubsArrivesFrom': '来自',
  'steps.view.stubsTitle':
    '{dir} {label} — 相距太远，无法画成连线。点击方框可绘出它。',
  'steps.view.forkTitle': '{condition} — 代码在此分叉；每条向外的线是一个分支。',
  'steps.view.forkTitlePlain': '代码在此分叉；每条向外的线是一个分支。',

  'kind.symbol': '符号',
  'kind.function': '函数',
  'kind.method': '方法',
  'kind.class': '类',
  'kind.interface': '接口',
  'kind.struct': '结构体',
  'kind.type_alias': '类型别名',
  'kind.enum': '枚举',
  'kind.enum_member': '枚举成员',
  'kind.constant': '常量',
  'kind.variable': '变量',
  'kind.property': '属性',
  'kind.field': '字段',
  'kind.file': '文件',
  'kind.route': '路由',
  'kind.component': '组件',
  'kind.namespace': '命名空间',
  'kind.module': '模块',
  'kind.trait': '特性',
  'kind.union': '联合类型',
  'kind.protocol': '协议',
  'kind.parameter': '参数',
  'kind.import': '导入',
  'kind.export': '导出',
};

export const messages: Record<Locale, MessageTable> = {
  en,
  'zh-CN': zh,
};

const PARAM = /\{\s*([\w.-]+)\s*\}/g;

function interpolate(template: string, params?: Record<string, string | number>): string {
  if (!params) return template;
  return template.replace(PARAM, (whole, name: string) => {
    const value = params[name];
    return value === undefined ? whole : String(value);
  });
}

export function t(
  locale: Locale,
  key: MessageKey,
  params?: Record<string, string | number>
): string {
  return interpolate(messages[locale][key], params);
}

/** Select a singular/plural message by count. */
export function tCount(
  locale: Locale,
  oneKey: MessageKey,
  manyKey: MessageKey,
  count: number,
  params: Record<string, string | number> = {}
): string {
  return t(locale, count === 1 ? oneKey : manyKey, { ...params, count });
}

export type CountUnit =
  | 'calls'
  | 'files'
  | 'references'
  | 'dependents'
  | 'hops'
  | 'directDependents'
  | 'testFiles'
  | 'routes'
  | 'lines'
  | 'symbols'
  | 'callers'
  | 'callees'
  | 'members'
  | 'extractionErrors'
  | 'types'
  | 'nameOnlyMatches'
  | 'links'
  | 'pairs'
  | 'loops'
  | 'groups'
  | 'modules'
  | 'screens'
  | 'ways'
  | 'transitions'
  | 'conditional'
  | 'dependentsOnIt';

const COUNT_KEYS: Record<CountUnit, readonly [MessageKey, MessageKey]> = {
  calls: ['count.calls.one', 'count.calls.many'],
  files: ['count.files.one', 'count.files.many'],
  references: ['count.references.one', 'count.references.many'],
  dependents: ['count.dependents.one', 'count.dependents.many'],
  hops: ['count.hops.one', 'count.hops.many'],
  directDependents: ['count.directDependents.one', 'count.directDependents.many'],
  testFiles: ['count.testFiles.one', 'count.testFiles.many'],
  routes: ['count.routes.one', 'count.routes.many'],
  lines: ['count.lines.one', 'count.lines.many'],
  symbols: ['count.symbols.one', 'count.symbols.many'],
  callers: ['count.callers.one', 'count.callers.many'],
  callees: ['count.callees.one', 'count.callees.many'],
  members: ['count.members.one', 'count.members.many'],
  extractionErrors: [
    'count.extractionErrors.one',
    'count.extractionErrors.many',
  ],
  types: ['count.types.one', 'count.types.many'],
  nameOnlyMatches: [
    'count.nameOnlyMatches.one',
    'count.nameOnlyMatches.many',
  ],
  links: ['count.links.one', 'count.links.many'],
  pairs: ['count.pairs.one', 'count.pairs.many'],
  loops: ['count.loops.one', 'count.loops.many'],
  groups: ['count.groups.one', 'count.groups.many'],
  modules: ['count.modules.one', 'count.modules.many'],
  screens: ['count.screens.one', 'count.screens.many'],
  ways: ['count.ways.one', 'count.ways.many'],
  transitions: ['count.transitions.one', 'count.transitions.many'],
  conditional: ['count.conditional.one', 'count.conditional.many'],
  dependentsOnIt: ['count.dependentsOnIt.one', 'count.dependentsOnIt.many'],
};

/** A localized, plural-aware number phrase such as `3 calls` / `3 次调用`. */
export function tCountUnit(locale: Locale, unit: CountUnit, count: number): string {
  const [oneKey, manyKey] = COUNT_KEYS[unit];
  return tCount(locale, oneKey, manyKey, count);
}

function normalizeSupportedLocale(tag: string | null | undefined): Locale | null {
  const normalized = tag?.trim().replace(/_/g, '-').toLowerCase();
  if (!normalized) return null;
  if (normalized === 'zh' || normalized.startsWith('zh-')) return 'zh-CN';
  if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
  return null;
}

/**
 * A stored preference wins over the browser; an unsupported stored value is
 * ignored so the browser language can still choose the default.
 */
export function resolveLocale(
  stored: string | null | undefined,
  language: string | null | undefined
): Locale {
  return normalizeSupportedLocale(stored) ?? normalizeSupportedLocale(language) ?? 'en';
}

export function detectLocale(): Locale {
  let stored: string | null = null;
  let language: string | null = null;
  try {
    stored = globalThis.localStorage?.getItem(LOCALE_STORAGE_KEY) ?? null;
  } catch {
    // Storage can be unavailable in privacy modes or embedded webviews.
  }
  try {
    language = globalThis.navigator?.language ?? null;
  } catch {
    // Fall through to English when the environment has no navigator.
  }
  return resolveLocale(stored, language);
}
