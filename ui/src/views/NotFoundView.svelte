<script lang="ts">
  import { t } from '../lib/i18n';
  import { getLocale } from '../lib/locale.svelte';

  interface Props {
    path: string;
  }
  let { path }: Props = $props();
  let locale = $derived(getLocale());
</script>

<div class="scroll">
  <div class="emptystate">
    <h2>{t(locale, 'notFound.title')}</h2>
    <p>
      <span class="mono">#{path}</span> {t(locale, 'notFound.message')}
      <a class="mono link" href="#/">{t(locale, 'notFound.theStart')}</a>{t(
        locale,
        'notFound.period'
      )}
    </p>
  </div>
</div>

<style>
  .scroll {
    height: 100%;
    overflow: auto;
  }

  .link {
    color: var(--accent);
    text-decoration: underline;
    text-decoration-color: var(--accent-line);
    text-underline-offset: 3px;
  }
</style>
