<script lang="ts">
  // Manifesto that lights up word by word as the reader scrolls (Ofici
  // mechanic). Text is always in the DOM; reduced-motion shows it lit.
  let { text }: { text: string } = $props();
  const words = $derived(text.split(/\s+/).filter(Boolean));
  let el: HTMLElement | undefined = $state();
  let progress = $state(0);

  $effect(() => {
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progress = 1;
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  });
</script>

<p bind:this={el} class="word-reveal">
  {#each words as word, i (i)}
    <span style={`color:#0b1226;opacity: ${0.75 + 0.25 * Math.min(1, Math.max(0, progress * words.length - i))}`}>{word}</span>{' '}
  {/each}
</p>

<style>
  .word-reveal {
    font-size: clamp(1.9rem, 4.4vw, 3.6rem);
    font-weight: 800;
    line-height: 1.18;
    letter-spacing: -0.02em;
    color: #0b1226;
    max-width: 22ch;
  }
  .word-reveal span { transition: opacity 0.15s linear; }
</style>
