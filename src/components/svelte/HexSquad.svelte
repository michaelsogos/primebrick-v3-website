<script lang="ts">
  // The squad: hexagonal bricks assembled as one structure; as the reader
  // scrolls through the tall sticky stage the bricks detach and drift away,
  // handing over to the parallax brick acts below (user mandate 2026-12-23).
  // Transform/opacity only, content always in the DOM (SEO + no-JS safe),
  // fully static under prefers-reduced-motion.
  interface Brick {
    name: string;
    role: string;
    color: string;
    paths: string[];
  }
  let { bricks, kicker, title, text, scrollHint }: {
    bricks: Brick[];
    kicker: string;
    title: string;
    text: string;
    scrollHint: string;
  } = $props();

  // Honeycomb offsets (unit = hex radius step), centre brick first.
  const OFFSETS = [
    [0, 0], [1, -0.58], [1, 0.58], [0, 1.16], [-1, 0.58], [-1, -0.58], [0, -1.16],
  ];

  let stage: HTMLElement | undefined = $state();
  let progress = $state(0);

  $effect(() => {
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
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

  const ease = (p: number) => p * p * (3 - 2 * p);
  function hexStyle(i: number): string {
    const [ox, oy] = OFFSETS[i % OFFSETS.length];
    const p = ease(progress);
    const drift = i === 0 ? p * 0.35 : p;
    const x = ox * 118 + ox * drift * 340;
    const y = oy * 118 + oy * drift * 340 - (i === 0 ? p * 60 : 0);
    const scale = 1 - drift * 0.45;
    const opacity = i === 0 ? 1 - p * 0.85 : 1 - p;
    return `transform: translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale}); opacity: ${opacity};`;
  }
</script>

<div bind:this={stage} class="squad-stage" data-hex-squad>
  <div class="squad-sticky">
    <div class="squad-copy" style={`opacity: ${1 - ease(progress) * 0.9}; transform: translateY(${-ease(progress) * 40}px);`}>
      <p class="squad-kicker">{kicker}</p>
      <h2>{title}</h2>
      <p class="squad-text">{text}</p>
    </div>
    <div class="squad-field" aria-hidden="true">
      {#each bricks as brick, i (brick.name)}
        <div class="hex" style={`${hexStyle(i)} --brick: ${brick.color};`}>
          <svg viewBox="0 0 100 100" class="hex-shape">
            <polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" />
          </svg>
          <div class="hex-inner">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="hex-glyph">
              {#each brick.paths as d (d)}<path {d} />{/each}
            </svg>
            <span class="hex-name">{brick.name}</span>
            <span class="hex-role">{brick.role}</span>
          </div>
        </div>
      {/each}
    </div>
    <ul class="sr-only">
      {#each bricks as brick (brick.name)}<li>{brick.name} — {brick.role}</li>{/each}
    </ul>
    <p class="squad-hint" style={`opacity: ${1 - progress * 3};`}>{scrollHint} ↓</p>
  </div>
</div>

<style>
  .squad-stage { position: relative; height: 240vh; }
  .squad-sticky {
    position: sticky; top: 0; height: 100vh; min-height: 640px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    overflow: hidden; padding: 2rem 1.5rem;
  }
  .squad-copy { text-align: center; max-width: 46rem; z-index: 2; will-change: transform, opacity; }
  .squad-kicker {
    text-transform: uppercase; letter-spacing: 0.22em; font-size: 0.72rem;
    font-weight: 700; color: #38bdf8; margin-bottom: 0.9rem;
  }
  .squad-copy h2 {
    font-size: clamp(2rem, 5vw, 3.4rem); font-weight: 800; line-height: 1.05;
    letter-spacing: -0.02em; color: #fff; margin: 0;
  }
  .squad-text { margin-top: 1.1rem; color: #94a3b8; font-size: 1.05rem; line-height: 1.65; }
  .squad-field { position: relative; width: min(92vw, 560px); height: 380px; margin-top: 1.5rem; flex-shrink: 0; }
  .hex {
    position: absolute; left: 50%; top: 50%; width: 132px; height: 132px;
    will-change: transform, opacity;
  }
  .hex-shape { position: absolute; inset: 0; width: 100%; height: 100%; }
  .hex-shape polygon {
    fill: color-mix(in srgb, var(--brick) 13%, #0b1220);
    stroke: var(--brick); stroke-width: 1.6;
  }
  .hex-inner {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 0.18rem;
    padding: 0 1.35rem; text-align: center; color: var(--brick);
  }
  .hex-glyph { width: 26px; height: 26px; }
  .hex-name { color: #f1f5f9; font-weight: 700; font-size: 0.8rem; line-height: 1.15; }
  .hex-role { color: #94a3b8; font-size: 0.62rem; line-height: 1.25; }
  .squad-hint { margin-top: 1rem; color: #64748b; font-size: 0.8rem; letter-spacing: 0.08em; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; overflow: hidden;
    clip: rect(0 0 0 0); white-space: nowrap;
  }
  @media (max-width: 640px) {
    .squad-field { transform: scale(0.72); height: 300px; margin-top: 0; }
    .squad-sticky { min-height: 560px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .squad-stage { height: auto; }
    .squad-sticky { position: static; height: auto; }
    .squad-hint { display: none; }
  }
</style>
