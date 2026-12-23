<script lang="ts">
  type HeadlineSegment = { text?: string; accentText?: string };
  let { segments, phrases }: { segments: readonly HeadlineSegment[]; phrases: readonly string[] } = $props();

  // Typewriter pacing (ms per grapheme). The phrases are full sentences, so
  // this runs faster than a short-word typewriter: the longest phrase types
  // in ~3s, holds, then deletes in ~1.5s.
  const TYPE_SPEED = 30;
  const DELETE_SPEED = 15;
  const PAUSE = 2000;
  const START_DELAY = 400;

  const gradientPalettes = [
    { from: '#fbbf24', to: '#fb7185' },  // amber-400 → rose-400
    { from: '#f472b6', to: '#fb923c' },  // pink-400 → orange-400
    { from: '#34d399', to: '#2dd4bf' },  // emerald-400 → teal-400
    { from: '#2dd4bf', to: '#a3e635' },  // teal-400 → lime-400
    { from: '#fb923c', to: '#f87171' },  // orange-400 → red-400
  ];

  let currentIndex = $state(0);
  let shown = $state('');
  // The caret stays solid while typing/deleting and only blinks at rest,
  // the way a real text cursor behaves.
  let atRest = $state(true);

  // The last phrase (tech factories / SaaS / lock-free PaaS, user directive
  // 2026-12-23) carries its own gradient, used by no other slogan.
  const uniqueGradient = { from: '#facc15', to: '#4ade80' };  // yellow-400 → green-400

  let currentGradient = $derived(
    currentIndex === phrases.length - 1
      ? uniqueGradient
      : gradientPalettes[currentIndex % gradientPalettes.length]
  );

  /** Splits into user-perceived characters so accents are never cut in half. */
  function graphemes(value: string): string[] {
    if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
      const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
      return Array.from(segmenter.segment(value), (s) => s.segment);
    }
    return Array.from(value);
  }

  function sleep(ms: number, signal: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, ms);
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(timer);
          reject(signal.reason);
        },
        { once: true }
      );
    });
  }

  // Vary each keystroke a little so it reads as typed rather than printed.
  const jitter = (ms: number) => ms * (0.6 + Math.random() * 0.8);

  async function run(list: readonly string[], signal: AbortSignal) {
    await sleep(START_DELAY, signal);
    let index = 0;
    while (true) {
      currentIndex = index;
      const chars = graphemes(list[index]);

      atRest = false;
      for (let i = 1; i <= chars.length; i++) {
        shown = chars.slice(0, i).join('');
        await sleep(jitter(TYPE_SPEED), signal);
      }

      atRest = true;
      await sleep(PAUSE, signal);

      atRest = false;
      for (let i = chars.length - 1; i >= 0; i--) {
        shown = chars.slice(0, i).join('');
        await sleep(DELETE_SPEED, signal);
      }

      atRest = true;
      await sleep(START_DELAY, signal);
      index = (index + 1) % list.length;
    }
  }

  $effect(() => {
    const list = phrases;
    if (list.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shown = list[0];
      atRest = true;
      return;
    }

    shown = '';
    const controller = new AbortController();
    run(list, controller.signal).catch(() => {
      // Aborted by unmount — nothing to clean up beyond the timers.
    });
    return () => controller.abort();
  });
</script>

<span class="rotating-headline">
  <span class="prefix">{#each segments as seg}{#if seg.text}{seg.text}{/if}{#if seg.accentText}<span class="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">{seg.accentText}</span>{/if}{/each}</span>
  <!-- Screen readers get the first phrase once, not every keystroke. -->
  <span class="sr-only">{phrases[0]}</span>
  <span class="phrase-grid" aria-hidden="true">
    <!-- Invisible copy of the current phrase reserves its exact height, so
         the subheadline and CTAs below never shift while it types. -->
    <span class="phrase-reserve">{phrases[currentIndex]}<span class="caret"></span></span>
    <span
      class="phrase"
      style="background-image: linear-gradient(to right, {currentGradient.from}, {currentGradient.to});"
    >{shown}<span
        class="caret"
        class:blink={atRest}
        style="background-color: {currentGradient.to};"
      ></span></span>
  </span>
</span>

<noscript>
  <span
    class="phrase-static"
    style="background-image: linear-gradient(to right, {gradientPalettes[0].from}, {gradientPalettes[0].to});"
  >{phrases[0]}</span>
</noscript>

<style>
  .rotating-headline {
    display: inline;
  }
  .prefix {
    display: block;
    background: linear-gradient(to bottom, #ffffff, #64748b);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .phrase-grid {
    display: grid;
    width: fit-content;
    max-width: 100%;
    margin-inline: auto;
    text-align: center;
  }
  .phrase-reserve,
  .phrase {
    grid-area: 1 / 1;
    display: block;
    white-space: pre-wrap;
  }
  .phrase-reserve {
    visibility: hidden;
  }
  .phrase,
  .phrase-static {
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .phrase-static {
    display: block;
  }
  .caret {
    display: inline-block;
    width: 0.05em;
    min-width: 3px;
    height: 0.92em;
    margin-left: 0.06em;
    border-radius: 9999px;
    vertical-align: -0.08em;
  }
  .caret.blink {
    animation: caret-blink 1.05s step-end infinite;
  }
  @keyframes caret-blink {
    50% {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .caret.blink {
      animation: none;
    }
  }
  @media (scripting: none) {
    .phrase-grid {
      display: none;
    }
  }
</style>
