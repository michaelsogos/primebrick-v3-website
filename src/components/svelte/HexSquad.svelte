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
    img: string;
  }
  let { bricks, kicker, title, text, scrollHint }: {
    bricks: Brick[];
    kicker: string;
    title: string;
    text: string;
    scrollHint: string;
  } = $props();

  // Centre brick + ring of seven, computed from the index in hexStyle.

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
  // Pixel-perfect honeycomb around Camelot (index 0): six bricks on the six
  // faces, the rest attached to their logically nearest neighbours.
  // Units are hex widths; pointy-top tiling offsets.
  const POS: [number, number][] = [
    [0, 0],        // Camelot — centre
    [0.5, -0.866], // Lancelot — NE face
    [0.5, 0.866],  // Avalon — SE face
    [-0.5, 0.866], // Nimue — SW face
    [1, 0],        // Chancellor — E face
    [-1, 0],       // Herald — W face
    [1.5, -0.866], // Kay — between Lancelot and Chancellor
    [-0.5, -0.866],// Galahad — NW face
    [1.5, 0.866],  // Bedivere — constable on the evidence side
    [1, 1.732],    // Blaise — between Avalon and Bedivere
  ];
  function hexStyle(i: number): string {
    const p = ease(progress);
    const [ox, oy] = POS[i % POS.length];
    const drift = Math.max(0, (p - 0.15) / 0.85);
    const len = Math.hypot(ox, oy) || 1;
    const dx = i === 0 ? 0 : (ox / len) * drift * 420;
    const dy = i === 0 ? -p * 70 : (oy / len) * drift * 420;
    const scale = 1 - drift * 0.25;
    const opacity = 1 - Math.max(0, (p - 0.55) / 0.45);
    return `transform: translate(calc(-50% + ${ox} * var(--hex) + ${dx}px), calc(-50% + ${oy} * var(--hex) + ${dy}px)) scale(${scale}); opacity: ${opacity};`;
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
          <img src={brick.img} alt="" width="512" height="591" loading={i === 0 ? 'eager' : 'lazy'} />
          <span class="hex-name">{brick.name}</span>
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
  .squad-field { --hex: 148px; position: relative; width: min(96vw, 660px); height: 620px; margin-top: 1.5rem; flex-shrink: 0; }
  .hex {
    position: absolute; left: calc(50% - var(--hex) * 0.25); top: calc(50% - var(--hex) * 0.43); width: var(--hex);
    will-change: transform, opacity; text-align: center;
  }
  .hex img { width: 100%; height: auto; display: block; filter: drop-shadow(0 10px 24px rgb(0 0 0 / 0.45)); }
  .hex-shape { position: absolute; inset: 0; width: 100%; height: 100%; }
  .hex-shape polygon {
    fill: color-mix(in srgb, var(--brick) 13%, #0b1220);
    stroke: var(--brick); stroke-width: 1.6;
  }
  .hex-name { position: absolute; left: 50%; bottom: 9%; transform: translateX(-50%); color: #f8fafc; font-weight: 700; font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; text-shadow: 0 1px 8px rgb(0 0 0 / 0.9); pointer-events: none; white-space: nowrap; }
  .squad-hint { margin-top: 1rem; color: #64748b; font-size: 0.8rem; letter-spacing: 0.08em; }
  .sr-only {
    position: absolute; width: 1px; height: 1px; overflow: hidden;
    clip: rect(0 0 0 0); white-space: nowrap;
  }
  @media (max-width: 640px) {
    .squad-field { --hex: 92px; height: 400px; }
    .squad-sticky { min-height: 560px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .squad-stage { height: auto; }
    .squad-sticky { position: static; height: auto; }
    .squad-hint { display: none; }
  }
</style>
