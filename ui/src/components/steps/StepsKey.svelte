<script lang="ts">
  /**
   * The Steps view's key.
   *
   * The same rows for both readings, worded for the one on screen: the kinds of
   * box are the same either way, and only the last rows differ — the canvas
   * explains its lines and pills, the rail its forks and terminals. On the
   * canvas it floats over the picture, bottom left; on the rail it is the last
   * thing in the document, because a rail scrolls and an overlay would sit on
   * top of the code it is explaining.
   */
  import { t } from '../../lib/i18n';
  import { getLocale } from '../../lib/locale.svelte';
  import { kindWord, type ProjectKind } from '../../lib/steps-model';

  interface Props {
    project: ProjectKind;
    /** The reading on screen: the rail's rows, or the canvas's. */
    order: boolean;
    /** A screen's picture, laid out by region rather than by distance. */
    regions?: boolean;
    /** In the flow of a scrolling rail rather than floating over a canvas. */
    flow: boolean;
    open: boolean;
    onToggle: (open: boolean) => void;
  }
  let { project, order, regions = false, flow, open, onToggle }: Props = $props();
  const locale = $derived(getLocale());
  const screenWord = $derived(kindWord('screen', project, undefined, locale));
</script>

<div class="legend" class:open class:flow>
  <button class="legend-h" onclick={() => onToggle(!open)} aria-expanded={open}>
    {t(locale, 'steps.key.title')} <span class="dim">{open ? '▾' : '▸'}</span>
  </button>
  {#if open}
    <div class="legend-body">
      <div class="lrow">
        <span class="k-box k-anchor mono"><span class="mark">●</span>{t(locale, 'steps.kind.start.one')}</span>
        <span
          >{t(
            locale,
            order
              ? 'steps.key.anchor.order'
              : regions
                ? 'steps.key.anchor.regions'
                : 'steps.key.anchor.tree',
            { screen: screenWord }
          )}</span
        >
      </div>
      {#if regions && !order}
        <div class="lrow">
          <span class="k-cap mono">{t(locale, 'steps.key.regionName')}</span>
          <span>{t(locale, 'steps.key.region', { screen: screenWord })}</span>
        </div>
        <div class="lrow">
          <span class="k-label">{t(locale, 'steps.key.noLine')}</span>
          <span>{t(locale, 'steps.key.regionNoLine', { screen: screenWord })}</span>
        </div>
      {/if}
      {#if !order}
        <div class="lrow">
          <span class="k-label mono">→ name</span>
          <span>{t(locale, 'steps.key.stub')}</span>
        </div>
      {/if}
      {#if project === 'api'}
        <div class="lrow">
          <span class="k-box mono">POST /x</span>
          <span>{t(locale, 'steps.key.endpoint')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-cross mono">⇢ fn</span>
          <span>{t(locale, 'steps.key.apiCross')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-store mono">set</span>
          <span>{t(locale, 'steps.key.dataCall')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-effect mono">db</span>
          <span>{t(locale, 'steps.key.apiEffect')}</span>
        </div>
      {:else if project === 'web'}
        <div class="lrow">
          <span class="k-box mono">/path</span>
          <span>{t(locale, 'steps.key.page')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-cross mono">⇢ fn</span>
          <span>{t(locale, 'steps.key.webCross')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-store mono">set</span>
          <span>{t(locale, 'steps.key.storeAction')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-effect mono">api</span>
          <span>{t(locale, 'steps.key.webEffect')}</span>
        </div>
      {:else}
        <div class="lrow">
          <span class="k-box mono">/path</span>
          <span>{t(locale, 'steps.key.screen')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-cross mono">⇢ fn</span>
          <span>{t(locale, 'steps.key.nativeCross')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-store mono">set</span>
          <span>{t(locale, 'steps.key.storeAction')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-effect mono">api</span>
          <span>{t(locale, 'steps.key.appEffect')}</span>
        </div>
      {/if}
      {#if order}
        <div class="lrow">
          <svg width="44" height="12" aria-hidden="true"><path d="M2 6 H42" class="k-line" /></svg>
          <span>{t(locale, 'steps.key.then')}</span>
        </div>
        <div class="lrow">
          <span class="k-box k-fork mono">x?</span>
          <span>{t(locale, 'steps.key.fork')}</span>
        </div>
        <div class="lrow">
          <span class="k-label mono">WHEN x</span>
          <span>{t(locale, 'steps.key.guard')}</span>
        </div>
        <div class="lrow">
          <span class="k-label">via x</span>
          <span>{t(locale, 'steps.key.plumbing')}</span>
        </div>
        <div class="lrow">
          <svg width="44" height="12" aria-hidden="true"><path d="M2 6 H42" class="k-line k-synth" /></svg>
          <span>{t(locale, 'steps.key.synth')}</span>
        </div>
        <div class="lrow">
          <span class="k-label mono">name …</span>
          <span>{t(locale, 'steps.key.cut', { screen: screenWord })}</span>
        </div>
      {:else}
        <div class="lrow">
          <svg width="44" height="12" aria-hidden="true"><path d="M2 6 H42" class="k-line" /></svg>
          <span>{t(locale, 'steps.key.leads')}</span>
        </div>
        <div class="lrow">
          <svg width="44" height="12" aria-hidden="true"><path d="M2 6 H42" class="k-line k-synth" /></svg>
          <span>{t(locale, 'steps.key.synth')}</span>
        </div>
        <div class="lrow">
          <svg width="44" height="12" aria-hidden="true"><path d="M2 6 H42" class="k-line k-back" /></svg>
          <span>{t(locale, 'steps.key.back')}</span>
        </div>
        <div class="lrow">
          <span class="k-label mono">x? · yes</span>
          <span>{t(locale, 'steps.key.decision')}</span>
        </div>
        <div class="lrow">
          <span class="k-label mono">→ …x</span>
          <span>{t(locale, 'steps.key.label')}</span>
        </div>
        <div class="lrow">
          <span class="k-label mono">name …</span>
          <span>{t(locale, 'steps.key.otherScreen')}</span>
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
.legend {
  position: absolute;
  left: 12px;
  bottom: 12px;
  z-index: 4;
  max-width: 400px;
  border: 1px solid var(--rule);
  background: var(--paper);
  font-size: 11.5px;
  color: var(--ink-2);
}
.legend-h {
  display: block;
  width: 100%;
  border: 0;
  background: transparent;
  padding: 5px 10px;
  text-align: left;
  color: var(--ink);
  font: 600 12px var(--sans);
  cursor: pointer;
}
.legend-body {
  padding: 2px 10px 8px;
  border-top: 1px solid var(--rule-soft);
}
.lrow {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 3px 0;
}
.lrow > :first-child {
  flex: 0 0 44px;
  display: inline-flex;
  justify-content: center;
}
.k-line {
  stroke: var(--ink);
  stroke-opacity: 0.6;
  stroke-width: 1.5;
  fill: none;
}
.k-line.k-synth {
  stroke-dasharray: 5 3;
}
.k-line.k-back {
  stroke: var(--accent);
  stroke-opacity: 0.8;
  stroke-dasharray: 4 3;
}
.k-label {
  font-size: 10.5px;
  color: var(--ink-3);
}
.k-cap {
  font-size: 10.5px;
  color: var(--ink-3);
  border-bottom: 1px solid var(--rule-soft);
  padding-bottom: 2px;
}
.k-box {
  box-sizing: border-box;
  padding: 1px 5px;
  border: 1px solid var(--ink);
  font-size: 10.5px;
  color: var(--ink);
  line-height: 14px;
}
.k-box.k-cross {
  border-left: 3px solid var(--accent);
}
.k-box.k-store {
  background: var(--paper-2);
}
.k-box.k-effect {
  border-style: dashed;
  border-color: var(--ink-3);
}
/* The decision's point draws quieter than a step, on the canvas and here. */
.k-box.k-fork {
  border-color: var(--ink-2);
}
.k-anchor .mark {
  font-size: 8px;
  margin-right: 3px;
  vertical-align: 1px;
}
  /* On the rail the key is the document's last block, not an overlay. */
  .legend.flow {
    position: static;
    margin: 28px 0 0;
    max-width: 520px;
  }
</style>
