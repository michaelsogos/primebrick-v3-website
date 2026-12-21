<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import { siTypescript, siPython, siRust, siGo, siKotlin, siOpenjdk } from 'simple-icons';

  type LanguageKey = 'ts' | 'py' | 'cs' | 'rs' | 'go' | 'java' | 'kt';
  type LanguageEntry = {
    key: LanguageKey;
    label: 'TypeScript' | 'Python' | 'C#' | 'Rust' | 'Go' | 'Java' | 'Kotlin';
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
    java?: Snippet;
    kt?: Snippet;
  }

  let { id, lang = 'en', ts, py, cs, rs, go, java, kt }: Props = $props();

  const DROPDOWN_LABELS: Record<string, string> = {
    en: 'Choose the comparison language',
    it: 'Scegli il linguaggio di confronto',
    de: 'Vergleichssprache wählen',
    es: 'Elige el lenguaje de comparación',
    pt: 'Escolhe a linguagem de comparação',
    fr: 'Choisir le langage de comparaison',
  };

  const COMING_SOON_COPY: Record<string, { prefix: string; suffix: string }> = {
    en: { prefix: 'Primebrick for', suffix: 'is on the way.' },
    it: { prefix: 'Primebrick per', suffix: 'è in arrivo.' },
    de: { prefix: 'Primebrick für', suffix: 'ist unterwegs.' },
    es: { prefix: 'Primebrick para', suffix: 'está en camino.' },
    pt: { prefix: 'Primebrick para', suffix: 'está a chegar.' },
    fr: { prefix: 'Primebrick pour', suffix: 'est en route.' },
  };

  const tsEntry: LanguageEntry = { key: 'ts', label: 'TypeScript', brand: '#3178C6', path: siTypescript.path, snippet: ts };

  const dropdownEntries: LanguageEntry[] = $derived([
    { key: 'py', label: 'Python', brand: '#3776AB', path: siPython.path, snippet: py },
    { key: 'cs', label: 'C#', brand: '#390091', snippet: cs },
    { key: 'rs', label: 'Rust', brand: '#DEA584', path: siRust.path, snippet: rs },
    { key: 'go', label: 'Go', brand: '#00ADD8', path: siGo.path, snippet: go },
    { key: 'java', label: 'Java', brand: '#ED8B00', path: siOpenjdk.path, snippet: java },
    { key: 'kt', label: 'Kotlin', brand: '#7F52FF', path: siKotlin.path, snippet: kt },
  ]);

  let active = $state<LanguageKey>('py');
  let open = $state(false);
  let rootEl = $state<HTMLElement | null>(null);

  const activeEntry = $derived(dropdownEntries.find((entry) => entry.key === active) ?? dropdownEntries[0]);
  const dropdownLabel = $derived(DROPDOWN_LABELS[lang] ?? DROPDOWN_LABELS.en);
  const comingSoonCopy = $derived(COMING_SOON_COPY[lang] ?? COMING_SOON_COPY.en);

  function select(key: LanguageKey) {
    active = key;
    open = false;
    tick().then(() => {
      rootEl?.querySelector<HTMLElement>('[data-language-dropdown]')?.focus();
    });
  }

  function focusOption(key: LanguageKey) {
    tick().then(() => {
      rootEl?.querySelector<HTMLElement>(`[role="option"][data-language="${key}"]`)?.focus();
    });
  }

  function toggleOpen() {
    open = !open;
    if (open) focusOption(active);
  }

  function onTriggerKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      open = true;
      focusOption(active);
    }
  }

  function onListKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      open = false;
      rootEl?.querySelector<HTMLElement>('[data-language-dropdown]')?.focus();
      return;
    }
    const focusedKey = (event.target as HTMLElement | null)?.dataset?.language as LanguageKey | undefined;
    const index = dropdownEntries.findIndex((entry) => entry.key === (focusedKey ?? active));
    let next = -1;
    if (event.key === 'ArrowDown') next = (index + 1) % dropdownEntries.length;
    if (event.key === 'ArrowUp') next = (index - 1 + dropdownEntries.length) % dropdownEntries.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = dropdownEntries.length - 1;
    if (next < 0) return;
    event.preventDefault();
    focusOption(dropdownEntries[next].key);
  }

  function onWindowClick(event: MouseEvent) {
    if (!open || !rootEl) return;
    if (event.target instanceof Node && !rootEl.contains(event.target)) open = false;
  }
</script>

<svelte:window onclick={onWindowClick} />

{#snippet langIcon(language: LanguageEntry, cls: string)}
  {#if language.key === 'py'}
    <svg class={cls} viewBox="0 0 24 24" aria-hidden="true">
      <path fill={`url(#${id}-python-brand)`} d={language.path} />
    </svg>
  {:else if language.key === 'cs'}
    <svg class={cls} viewBox="0 0 507 552" aria-hidden="true">
      <path fill={language.brand} d="m435.279,113.284l-188.088,-108.592c-10.835,-6.257 -28.567,-6.257 -39.402,0l-188.088,108.592c-10.836,6.255 -19.701,21.612 -19.701,34.124l0,217.185c0.843,14.571 8.286,26.639 19.701,34.123l188.088,108.592c10.835,6.257 28.567,6.257 39.402,0l188.088,-108.592c12.248,-8.146 19.219,-20.408 19.701,-34.123l0,-217.185c-0.44,-13.165 -8.323,-26.443 -19.701,-34.124z" />
      <path fill="#020617" d="m75.83,256.001c-0.891,-148.089 197.459,-213.479 282.996,-75.878l-65.635,37.98c-39.622,-65.534 -138.001,-42.101 -141.532,37.897c1.06,73.729 97.754,107.978 141.536,37.893l65.635,37.979c-75.382,130.863 -279.198,83.781 -283,-75.871zm250.17,-43.001l12.5,0l-8.541,82.5l-12.735,0l8.776,-82.5zm26.776,0l12.5,0l-8.541,82.5l-12.735,0l8.776,-82.5zm-40.776,19.592l62.5,0l0,12.072l-62.5,0l0,-12.072zm-3.5,29.408l62.5,0l0,12.072l-62.5,0l0,-12.072z" />
    </svg>
  {:else}
    <svg class={cls} viewBox="0 0 24 24" aria-hidden="true">
      <path fill={language.brand} d={language.path} />
    </svg>
  {/if}
{/snippet}

<div data-polyglot-example={id} class="polyglot-compare" bind:this={rootEl}>
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-python-brand`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#3776AB" />
        <stop offset="0.52" stop-color="#3776AB" />
        <stop offset="0.53" stop-color="#FFD43B" />
        <stop offset="1" stop-color="#FFD43B" />
      </linearGradient>
    </defs>
  </svg>

  <div class="compare-grid">
    <section data-pane="ts" class="pane">
      <header class="pane-header">
        <span data-pane-badge class="pane-badge" style:--brand={tsEntry.brand}>
          {@render langIcon(tsEntry, 'h-3.5 w-3.5 flex-shrink-0')}
          <span>{tsEntry.label}</span>
        </span>
      </header>
      <div class="pane-body" data-example-lang="ts">
        {@render tsEntry.snippet!()}
      </div>
    </section>

    <section data-pane="other" class="pane">
      <header class="pane-header">
        <div class="dropdown">
          <button
            type="button"
            data-language-dropdown
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label={dropdownLabel}
            class="dropdown-trigger"
            style:--brand={activeEntry.brand}
            onclick={toggleOpen}
            onkeydown={onTriggerKeydown}
          >
            {@render langIcon(activeEntry, 'h-3.5 w-3.5 flex-shrink-0')}
            <span>{activeEntry.label}</span>
            <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          {#if open}
            <ul role="listbox" aria-label={dropdownLabel} class="dropdown-list" onkeydown={onListKeydown}>
              {#each dropdownEntries as language (language.key)}
                <li>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active === language.key}
                    data-language={language.key}
                    data-brand-color={language.brand}
                    class="dropdown-option"
                    style:--brand={language.brand}
                    onclick={() => select(language.key)}
                  >
                    {@render langIcon(language, 'h-3.5 w-3.5 flex-shrink-0')}
                    <span>{language.label}</span>
                  </button>
                </li>
              {/each}
            </ul>
          {/if}
        </div>
      </header>
      {#if activeEntry.snippet}
        <div class="pane-body" data-example-lang={activeEntry.key}>
          {@render activeEntry.snippet()}
        </div>
      {:else}
        <div class="pane-body coming-pane" data-coming-soon={activeEntry.key}>
          <div class="coming-soon-glow" style:--brand={activeEntry.brand}></div>
          <div class="relative mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-900/80 shadow-xl">
            {@render langIcon(activeEntry, 'h-7 w-7')}
          </div>
          <div class="relative font-mono text-[13px] font-bold uppercase tracking-[0.32em] text-slate-100">Coming soon</div>
          <p class="relative mt-2 max-w-[34ch] text-[12px] leading-relaxed text-slate-400">
            {comingSoonCopy.prefix} {activeEntry.label} {comingSoonCopy.suffix}
          </p>
        </div>
      {/if}
    </section>
  </div>
</div>

<style>
  .polyglot-compare {
    min-width: 0;
    position: relative;
    overflow: hidden;
    border-radius: 0 0 0.75rem 0.75rem;
  }

  .compare-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
    gap: 1px;
    background: rgb(30 41 59 / 0.55);
  }

  .pane {
    min-width: 0;
    background: rgb(2 6 23 / 0.95);
  }

  .pane-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border-bottom: 1px solid rgb(30 41 59 / 0.7);
    padding: 0.45rem 0.75rem;
  }

  .pane-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-family: ui-monospace, monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: #e2e8f0;
    box-shadow: inset 0 -2px 0 var(--brand);
    padding-bottom: 2px;
  }

  .dropdown {
    position: relative;
  }

  .dropdown-trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    border-radius: 0.5rem;
    border: 1px solid rgb(51 65 85 / 0.8);
    background: rgb(15 23 42 / 0.8);
    padding: 0.3rem 0.6rem;
    font-family: ui-monospace, monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: #e2e8f0;
    cursor: pointer;
    box-shadow: inset 0 -2px 0 var(--brand);
    transition: background 120ms ease, border-color 120ms ease;
  }

  .dropdown-trigger:hover {
    background: rgb(30 41 59 / 0.9);
    border-color: rgb(71 85 105 / 0.9);
  }

  .chevron {
    height: 0.7rem;
    width: 0.7rem;
    color: #94a3b8;
  }

  .dropdown-list {
    position: absolute;
    top: calc(100% + 4px);
    right: 0;
    z-index: 50;
    min-width: 10.5rem;
    list-style: none;
    margin: 0;
    padding: 0.3rem;
    border-radius: 0.65rem;
    border: 1px solid rgb(51 65 85 / 0.9);
    background: rgb(2 6 23 / 0.98);
    box-shadow: 0 18px 42px rgb(0 0 0 / 0.55);
  }

  .dropdown-option {
    display: flex;
    width: 100%;
    align-items: center;
    gap: 0.5rem;
    border-radius: 0.45rem;
    border: none;
    background: transparent;
    padding: 0.42rem 0.6rem;
    font-family: ui-monospace, monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: #cbd5e1;
    cursor: pointer;
    box-shadow: inset 2px 0 0 var(--brand);
    transition: background 100ms ease, color 100ms ease;
  }

  .dropdown-option:hover,
  .dropdown-option:focus-visible {
    background: rgb(30 41 59 / 0.7);
    color: #f1f5f9;
    outline: none;
  }

  .dropdown-option[aria-selected='true'] {
    background: rgb(30 41 59 / 0.55);
    color: #ffffff;
  }

  .pane-body {
    min-width: 0;
  }

  .coming-pane {
    position: relative;
    display: flex;
    min-height: 190px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 2rem 1.5rem;
    text-align: center;
  }

  .coming-soon-glow {
    position: absolute;
    width: 240px;
    height: 240px;
    border-radius: 9999px;
    background: radial-gradient(circle, color-mix(in srgb, var(--brand) 24%, transparent), transparent 68%);
    filter: blur(8px);
  }

  /* word-wrap enforcement — the comparison shrinks instead of scrolling.
     Inline `white-space: pre` on the hand-highlighted lines loses against
     this author-level !important rule on purpose: the user ratified
     word-wrap as the adaptive behavior. */
  :global([data-polyglot-example] pre),
  :global([data-polyglot-example] pre div) {
    white-space: pre-wrap !important;
    overflow-wrap: anywhere;
  }
</style>
