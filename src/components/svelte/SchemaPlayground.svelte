<script lang="ts">
  // One declaration, three surfaces: the visitor names an entity and its
  // fields, and table, form and API are generated from that declaration in
  // the browser — the PrimeBrick metadata contract in miniature.
  let { entityLabel, fieldsLabel, generatedLabel }: {
    entityLabel: string;
    fieldsLabel: string;
    generatedLabel: string;
  } = $props();

  let entity = $state('Invoice');
  let fieldsRaw = $state('number, customer, total, due date, paid');

  const fields = $derived(
    fieldsRaw.split(',').map((f) => f.trim()).filter(Boolean).slice(0, 6),
  );
  const slug = $derived(
    entity.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'entity',
  );
  const sample = (f: string) =>
    /total|price|amount/i.test(f) ? '€ 1,240.00'
    : /date|due/i.test(f) ? '2026-12-23'
    : /paid|active|done/i.test(f) ? '✓'
    : /number|code|id/i.test(f) ? 'INV-0042'
    : 'Acme S.r.l.';
</script>

<div class="play" data-schema-playground>
  <div class="play-inputs">
    <label>
      <span>{entityLabel}</span>
      <input bind:value={entity} maxlength="32" autocomplete="off" />
    </label>
    <label>
      <span>{fieldsLabel}</span>
      <input bind:value={fieldsRaw} maxlength="120" autocomplete="off" />
    </label>
    <pre class="play-code">{`entity ${entity.trim() || 'Entity'} {
${fields.map((f) => `  ${f.replace(/\s+/g, '_')}`).join('\n')}
}`}</pre>
  </div>
  <div class="play-out" aria-live="polite">
    <p class="play-generated">{generatedLabel}</p>
    <div class="play-table" role="table" aria-label={entity}>
      <div class="play-row play-head" role="row">
        {#each fields as f (f)}<span role="columnheader">{f}</span>{/each}
      </div>
      <div class="play-row" role="row">
        {#each fields as f (f)}<span role="cell">{sample(f)}</span>{/each}
      </div>
    </div>
    <div class="play-form">
      {#each fields.slice(0, 3) as f (f)}
        <label><span>{f}</span><input value={sample(f)} readonly tabindex="-1" /></label>
      {/each}
    </div>
    <pre class="play-api">{`GET  /api/${slug}
POST /api/${slug}
GET  /api/${slug}/:id   → OpenAPI ✓`}</pre>
  </div>
</div>

<style>
  .play {
    display: grid; gap: 1.5rem; text-align: left;
  }
  @media (min-width: 900px) { .play { grid-template-columns: 1fr 1.2fr; } }
  .play-inputs label, .play-form label { display: block; margin-bottom: 1rem; }
  .play-inputs span, .play-form span {
    display: block; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: #7dd3fc; margin-bottom: 0.4rem;
  }
  .play input {
    width: 100%; background: #0b1220; border: 1px solid #1e293b; border-radius: 0.65rem;
    color: #f1f5f9; padding: 0.65rem 0.85rem; font-size: 0.95rem;
  }
  .play input:focus-visible { outline: 2px solid #38bdf8; outline-offset: 2px; }
  .play-code, .play-api {
    background: #070d18; border: 1px solid #16233a; border-radius: 0.8rem;
    padding: 1rem 1.1rem; color: #a5f3fc; font-size: 0.85rem; line-height: 1.6;
    overflow-x: auto; margin: 0;
  }
  .play-generated {
    font-size: 0.72rem; font-weight: 700; letter-spacing: 0.14em;
    text-transform: uppercase; color: #64748b; margin: 0 0 0.7rem;
  }
  .play-table { border: 1px solid #1e293b; border-radius: 0.8rem; overflow: hidden; margin-bottom: 1rem; }
  .play-row { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; }
  .play-row span {
    padding: 0.6rem 0.8rem; font-size: 0.85rem; color: #cbd5e1;
    border-right: 1px solid #16233a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .play-row span:last-child { border-right: 0; }
  .play-head span { background: #0b1220; color: #7dd3fc; font-weight: 700; text-transform: capitalize; }
  .play-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 0.8rem; }
  .play-form label { margin-bottom: 0.2rem; }
  .play-form input { color: #94a3b8; }
  .play-api { margin-top: 1rem; color: #86efac; }
</style>
