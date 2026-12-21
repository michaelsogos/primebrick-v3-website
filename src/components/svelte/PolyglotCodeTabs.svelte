<script lang="ts">
  import type { Snippet } from 'svelte';
  import { siTypescript, siPython, siRust, siGo } from 'simple-icons';

  type LanguageKey = 'ts' | 'py' | 'cs' | 'rs' | 'go';
  type LanguageEntry = {
    key: LanguageKey;
    label: 'TypeScript' | 'Python' | 'C#' | 'Rust' | 'Go';
    brand: string;
    path?: string;
    snippet?: Snippet;
  };

  interface Props {
    id: string;
    lang?: string;
    children?: Snippet;
    ts: Snippet;
    py?: Snippet;
    cs?: Snippet;
    rs?: Snippet;
    go?: Snippet;
  }

  let { id, lang = 'en', ts, py, cs, rs, go }: Props = $props();

  const TABLIST_LABELS: Record<string, string> = {
    en: 'Code example language',
    it: 'Linguaggio dell’esempio di codice',
    de: 'Sprache des Codebeispiels',
    es: 'Lenguaje del ejemplo de código',
    pt: 'Linguagem do exemplo de código',
    fr: 'Langage de l’exemple de code',
  };

  const COMING_SOON_COPY: Record<string, { prefix: string; suffix: string }> = {
    en: { prefix: 'Primebrick for', suffix: 'is on the way.' },
    it: { prefix: 'Primebrick per', suffix: 'è in arrivo.' },
    de: { prefix: 'Primebrick für', suffix: 'ist unterwegs.' },
    es: { prefix: 'Primebrick para', suffix: 'está en camino.' },
    pt: { prefix: 'Primebrick para', suffix: 'está a chegar.' },
    fr: { prefix: 'Primebrick pour', suffix: 'est en route.' },
  };

  const entries: LanguageEntry[] = $derived([
    { key: 'ts', label: 'TypeScript', brand: '#3178C6', path: siTypescript.path, snippet: ts },
    { key: 'py', label: 'Python', brand: '#3776AB', path: siPython.path, snippet: py },
    { key: 'cs', label: 'C#', brand: '#390091', snippet: cs },
    { key: 'rs', label: 'Rust', brand: '#DEA584', path: siRust.path, snippet: rs },
    { key: 'go', label: 'Go', brand: '#00ADD8', path: siGo.path, snippet: go },
  ]);

  let active = $state<LanguageKey>('ts');
  const tablistLabel = $derived(TABLIST_LABELS[lang] ?? TABLIST_LABELS.en);
  const comingSoonCopy = $derived(COMING_SOON_COPY[lang] ?? COMING_SOON_COPY.en);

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

<div data-polyglot-example={id} class="polyglot-code-tabs">
  <div role="tablist" aria-label={tablistLabel} class="polyglot-tablist relative z-10 flex items-end gap-1 overflow-x-auto px-2 pb-px pt-2">
    {#each entries as language (language.key)}
      <button
        type="button"
        role="tab"
        id={`${id}-tab-${language.key}`}
        aria-selected={active === language.key}
        aria-controls={`${id}-panel-${language.key}`}
        tabindex={active === language.key ? 0 : -1}
        data-language={language.key}
        data-brand-color={language.brand}
        style:--brand={language.brand}
        onclick={() => activate(language.key)}
        onkeydown={onKeydown}
        class={active === language.key
          ? 'language-tab language-tab-active z-10 -mb-px flex min-w-fit items-center gap-2 rounded-t-lg border-x border-t border-slate-700/80 bg-slate-950 px-3 py-2 text-[11px] font-semibold tracking-[0.01em] text-slate-100 transition-colors'
          : 'language-tab flex min-w-fit items-center gap-2 rounded-t-lg border-x border-t border-transparent px-3 py-2 text-[11px] font-semibold tracking-[0.01em] text-slate-500 transition-colors hover:border-slate-800 hover:bg-slate-900/70 hover:text-slate-300'}
      >
        {#if language.key === 'py'}
          <svg class="h-3.5 w-3.5 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id={`${id}-python-brand`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#3776AB" />
                <stop offset="0.52" stop-color="#3776AB" />
                <stop offset="0.53" stop-color="#FFD43B" />
                <stop offset="1" stop-color="#FFD43B" />
              </linearGradient>
            </defs>
            <path fill={`url(#${id}-python-brand)`} d={language.path} />
          </svg>
        {:else if language.key === 'cs'}
          <svg class="h-3.5 w-3.5 flex-shrink-0" viewBox="0 0 507 552" aria-hidden="true">
            <path fill={language.brand} d="m435.279,113.284l-188.088,-108.592c-10.835,-6.257 -28.567,-6.257 -39.402,0l-188.088,108.592c-10.836,6.255 -19.701,21.612 -19.701,34.124l0,217.185c0.843,14.571 8.286,26.639 19.701,34.123l188.088,108.592c10.835,6.257 28.567,6.257 39.402,0l188.088,-108.592c12.248,-8.146 19.219,-20.408 19.701,-34.123l0,-217.185c-0.44,-13.165 -8.323,-26.443 -19.701,-34.124z" />
            <path fill="#020617" d="m75.83,256.001c-0.891,-148.089 197.459,-213.479 282.996,-75.878l-65.635,37.98c-39.622,-65.534 -138.001,-42.101 -141.532,37.897c1.06,73.729 97.754,107.978 141.536,37.893l65.635,37.979c-75.382,130.863 -279.198,83.781 -283,-75.871zm250.17,-43.001l12.5,0l-8.541,82.5l-12.735,0l8.776,-82.5zm26.776,0l12.5,0l-8.541,82.5l-12.735,0l8.776,-82.5zm-40.776,19.592l62.5,0l0,12.072l-62.5,0l0,-12.072zm-3.5,29.408l62.5,0l0,12.072l-62.5,0l0,-12.072z" />
          </svg>
        {:else}
          <svg class="h-3.5 w-3.5 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path fill={language.brand} d={language.path} />
          </svg>
        {/if}
        <span>{language.label}</span>
      </button>
    {/each}
  </div>

  <div data-code-panel class="relative z-0 overflow-hidden rounded-b-xl rounded-tr-xl border border-slate-800/70 bg-slate-950/95">
    {#each entries as language (language.key)}
      {#if active === language.key}
        {#if language.snippet}
          <div
            role="tabpanel"
            id={`${id}-panel-${language.key}`}
            aria-labelledby={`${id}-tab-${language.key}`}
            data-example-lang={language.key}
          >
            {@render language.snippet()}
          </div>
        {:else}
          <div
            role="tabpanel"
            id={`${id}-panel-${language.key}`}
            aria-labelledby={`${id}-tab-${language.key}`}
            data-coming-soon={language.key}
            class="relative flex min-h-[190px] flex-col items-center justify-center overflow-hidden px-6 py-8 text-center"
          >
            <div class="coming-soon-glow" style:--brand={language.brand}></div>
            <div class="relative mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-900/80 shadow-xl">
              {#if language.key === 'py'}
                <svg class="h-7 w-7" viewBox="0 0 24 24" aria-hidden="true">
                  <defs>
                    <linearGradient id={`${id}-python-placeholder-brand`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stop-color="#3776AB" />
                      <stop offset="0.52" stop-color="#3776AB" />
                      <stop offset="0.53" stop-color="#FFD43B" />
                      <stop offset="1" stop-color="#FFD43B" />
                    </linearGradient>
                  </defs>
                  <path fill={`url(#${id}-python-placeholder-brand)`} d={language.path} />
                </svg>
              {:else if language.key === 'cs'}
                <svg class="h-7 w-7" viewBox="0 0 507 552" aria-hidden="true">
                  <path fill={language.brand} d="m435.279,113.284l-188.088,-108.592c-10.835,-6.257 -28.567,-6.257 -39.402,0l-188.088,108.592c-10.836,6.255 -19.701,21.612 -19.701,34.124l0,217.185c0.843,14.571 8.286,26.639 19.701,34.123l188.088,108.592c10.835,6.257 28.567,6.257 39.402,0l188.088,-108.592c12.248,-8.146 19.219,-20.408 19.701,-34.123l0,-217.185c-0.44,-13.165 -8.323,-26.443 -19.701,-34.124z" />
                  <path fill="#020617" d="m75.83,256.001c-0.891,-148.089 197.459,-213.479 282.996,-75.878l-65.635,37.98c-39.622,-65.534 -138.001,-42.101 -141.532,37.897c1.06,73.729 97.754,107.978 141.536,37.893l65.635,37.979c-75.382,130.863 -279.198,83.781 -283,-75.871zm250.17,-43.001l12.5,0l-8.541,82.5l-12.735,0l8.776,-82.5zm26.776,0l12.5,0l-8.541,82.5l-12.735,0l8.776,-82.5zm-40.776,19.592l62.5,0l0,12.072l-62.5,0l0,-12.072zm-3.5,29.408l62.5,0l0,12.072l-62.5,0l0,-12.072z" />
                </svg>
              {:else}
                <svg class="h-7 w-7" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill={language.brand} d={language.path} />
                </svg>
              {/if}
            </div>
            <div class="relative font-mono text-[13px] font-bold uppercase tracking-[0.32em] text-slate-100">Coming soon</div>
            <p class="relative mt-2 max-w-[34ch] text-[12px] leading-relaxed text-slate-400">
              {comingSoonCopy.prefix} {language.label} {comingSoonCopy.suffix}
            </p>
          </div>
        {/if}
      {/if}
    {/each}
  </div>
</div>

<style>
  .polyglot-code-tabs {
    min-width: 0;
  }

  .polyglot-tablist {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .polyglot-tablist::-webkit-scrollbar {
    display: none;
  }

  .language-tab {
    box-shadow: inset 0 2px 0 var(--brand);
  }

  .language-tab:not(.language-tab-active) {
    box-shadow: inset 0 2px 0 color-mix(in srgb, var(--brand) 42%, transparent);
  }

  .language-tab-active {
    border-bottom-color: transparent;
  }

  .coming-soon-glow {
    position: absolute;
    inset: auto;
    width: 240px;
    height: 240px;
    border-radius: 9999px;
    background: radial-gradient(circle, color-mix(in srgb, var(--brand) 24%, transparent), transparent 68%);
    filter: blur(8px);
    opacity: 0.72;
  }

  [data-example-lang] > :global(astro-slot) {
    display: contents;
  }
</style>
