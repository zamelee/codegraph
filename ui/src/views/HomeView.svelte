<script lang="ts">
  /**
   * The empty screen — and the answer to "where do I start".
   *
   * Nothing selected is the normal first state of a viewer opened on a project
   * nobody has read before, so it carries the same entry points the palette
   * shows at rest, at full length: the routes a request arrives on, the files
   * that run something at module level, the tests that exercise the most of the
   * project, and the symbols the most code depends on. Every one of them is
   * derived from the graph — see `src/ui-server/api/entrypoints.ts` for what
   * each is derived from.
   *
   * The full-length version, with the same rows grouped by file and able to
   * start a flow, is `#/entry` (`EntryView`); this screen links to it.
   */
  import PaletteRows from '../components/PaletteRows.svelte';
  import SavedTrails from '../components/SavedTrails.svelte';
  import { palette } from '../lib/palette.svelte';
  import { buildEntryPalette, type PaletteItem } from '../lib/search-model';
  import { entryHref, fileHref, flowHref, navigate } from '../lib/navigation';
  import { openEntryTarget, walkTo } from '../lib/walk';
  import { t } from '../lib/i18n';
  import { getLocale } from '../lib/locale.svelte';

  interface Props {
    project?: string | null;
  }
  let { project = null }: Props = $props();

  $effect(() => {
    void palette.ensureEntries();
  });

  let locale = $derived(getLocale());
  let entries = $derived(buildEntryPalette(palette.entries, { locale }));

  function pick(item: PaletteItem) {
    // The empty screen only ever shows entry points, which are never flows —
    // but the row type is shared, so the branch is here rather than assumed away.
    if (item.type === 'flow') {
      navigate(flowHref({ from: item.from, to: item.to }));
      return;
    }
    if (item.type === 'entry') {
      openEntryTarget(item.row.target);
      return;
    }
    const id = item.type === 'route' ? item.nodeId : item.id;
    if (!id) return;
    // A file opens the File view — its outline plus the import rails. The
    // entry-point rows are files far more often than the palette's are.
    if (item.type === 'symbol' && item.node.kind === 'file') {
      navigate(fileHref(item.node.file));
      return;
    }
    walkTo(
      item.type === 'route'
        ? { id, name: item.handler, kind: null }
        : { id, name: item.node.name, kind: item.node.kind },
      'start'
    );
  }
</script>

<div class="scroll">
  <div class="emptystate">
    <h2>{t(locale, 'home.nothingSelected')}</h2>
    <p>
      {project
        ? t(locale, 'home.searchLeadProject', { project })
        : t(locale, 'home.searchLead')}
      <code>/</code>
      {t(locale, 'home.focusSearch')}
    </p>
    <p>{t(locale, 'home.readingHelp')}</p>
  </div>

  <!-- Above the derived lists on purpose: a walk somebody named and kept is a
       better place to start than any ranking, when there is one. It draws
       nothing at all when there is not. -->
  <div class="saved">
    <SavedTrails />
  </div>

  {#if entries.sections.length > 0}
    <section class="entries" aria-label={t(locale, 'home.whereToStart')}>
      <div class="entries-h">
        <h3>{t(locale, 'home.whereToStart')}</h3>
        <a href={entryHref()}>{t(locale, 'home.allEntryPoints')}</a>
      </div>
      <div class="rows">
        <PaletteRows palette={entries} onpick={pick} />
      </div>
    </section>
  {/if}
</div>

<style>
  .scroll {
    height: 100%;
    overflow: auto;
  }

  /* `.emptystate` itself is global (app.css) and shared with the other views;
     only its bottom padding changes here, to sit against the list below. */
  .scroll :global(.emptystate) {
    padding-bottom: 8px;
  }

  .saved {
    max-width: 800px;
    padding: 8px 40px 0;
  }

  .entries {
    max-width: 720px;
    padding: 8px 40px 48px;
  }

  .entries-h {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 8px;
  }

  .entries h3 {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
  }

  .entries-h a {
    color: var(--ink-2);
    font-size: 12px;
  }

  .entries-h a:hover {
    color: var(--ink);
    text-decoration: underline;
  }

  .rows {
    border: 1px solid var(--rule-soft);
  }
</style>
