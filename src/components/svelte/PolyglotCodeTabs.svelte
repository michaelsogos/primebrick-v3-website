<script lang="ts">
  import type { Snippet } from 'svelte';

  type LanguageKey = 'ts' | 'py' | 'cs';
  type LanguageEntry = { key: LanguageKey; label: 'TS' | 'PY' | 'C#'; snippet: Snippet };

  interface Props {
    id: string;
    lang?: string;
    children?: Snippet;
    ts: Snippet;
    py?: Snippet;
    cs?: Snippet;
  }

  let { id, lang = 'en', ts, py, cs }: Props = $props();

  const TABLIST_LABELS: Record<string, string> = {
    en: 'Code example language',
    it: 'Linguaggio dell’esempio di codice',
    de: 'Sprache des Codebeispiels',
    es: 'Lenguaje del ejemplo de código',
    pt: 'Linguagem do exemplo de código',
    fr: 'Langage de l’exemple de code',
  };

  const entries: LanguageEntry[] = $derived([
    { key: 'ts', label: 'TS', snippet: ts },
    ...(py ? [{ key: 'py' as const, label: 'PY' as const, snippet: py }] : []),
    ...(cs ? [{ key: 'cs' as const, label: 'C#' as const, snippet: cs }] : []),
  ]);

  let active = $state<LanguageKey>('ts');
  const tablistLabel = $derived(TABLIST_LABELS[lang] ?? TABLIST_LABELS.en);

  function activate(key: LanguageKey, moveFocus = false) {
    active = key;
    if (!moveFocus) return;
    requestAnimationFrame(() => {
      const tab = document.getElementById(`${id}-tab-${key}`);
      if (tab instanceof HTMLElement) tab.focus();
    });
  }

  function onKeydown(event: KeyboardEvent) {
    const current = entries.findIndex((entry) => entry.key === active);
    if (current < 0) return;
    let next = -1;
    if (event.key === 'ArrowRight') next = (current + 1) % entries.length;
    if (event.key === 'ArrowLeft') next = (current - 1 + entries.length) % entries.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = entries.length - 1;
    if (next < 0) return;
    event.preventDefault();
    activate(entries[next].key, true);
  }
</script>

<div data-polyglot-example={id}>
  <div role="tablist" aria-label={tablistLabel} class="flex items-center gap-1 border-b border-slate-800/50 bg-slate-900/35 px-3 py-2">
    {#each entries as language (language.key)}
      <button
        type="button"
        role="tab"
        id={`${id}-tab-${language.key}`}
        aria-selected={active === language.key}
        aria-controls={`${id}-panel-${language.key}`}
        tabindex={active === language.key ? 0 : -1}
        onclick={() => activate(language.key)}
        onkeydown={onKeydown}
        class={active === language.key
          ? 'rounded-md border border-sky-500/40 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-sky-300 transition-colors'
          : 'rounded-md border border-transparent px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-slate-500 transition-colors hover:border-slate-700 hover:bg-slate-800/60 hover:text-slate-300'}
      >{language.label}</button>
    {/each}
  </div>

  {#each entries as language (language.key)}
    {#if active === language.key}
      <div
        role="tabpanel"
        id={`${id}-panel-${language.key}`}
        aria-labelledby={`${id}-tab-${language.key}`}
        data-example-lang={language.key}
      >
        {@render language.snippet()}
      </div>
    {/if}
  {/each}
</div>

<style>
  [data-example-lang] > :global(astro-slot) {
    display: contents;
  }
</style>
