<script lang="ts">
  /**
   * ComplianceMegaMenu — "Compliances & Regulations" megamenu (user-ratified
   * 2-level IA, plan Part O 2026-12-18): the megamenu and the all-compliances
   * overview are THE SAME NATURE IN TWO VIEWS — both lead to L2. First entry
   * "Tutte le compliances" → overview; then SECTOR GROUPS, each header linking
   * to the sector page (when live) and each acronym tile linking to its
   * inner-page SECTION anchor (/compliance/privacy/#gdpr). Acronyms are never
   * routes. Tiles of missing sector pages render inert — honest state.
   */
  import { type LangCode } from '../../i18n/translations';
  import { getComplianceCopy, type ComplianceKey, type SectorKey } from '../../i18n/compliance';

  let {
    currentLang = 'en',
    activeCompliance = null,
  }: {
    currentLang?: string;
    activeCompliance?: string | null;
  } = $props();

  let open = $state(false);

  function toggle() {
    const willOpen = !open;
    if (willOpen) window.dispatchEvent(new CustomEvent('megamenu-open'));
    open = willOpen;
  }

  function close() {
    open = false;
  }

  function closeOnOtherOpen(_e: Event) {
    if (open) open = false;
  }

  $effect(() => {
    window.addEventListener('megamenu-open', closeOnOtherOpen);
    return () => window.removeEventListener('megamenu-open', closeOnOtherOpen);
  });

  const langCode = $derived((currentLang as LangCode) ?? 'en');
  const complianceHref = $derived(langCode === 'en' ? '/en/compliance/' : `/${langCode}/compliance/`);
  const cc = $derived(getComplianceCopy(langCode));

  // Flat sector-ordered entries — sectors determine ORDER ONLY, never menu
  // furniture (ratified). Icons/colors are sector-level identity.
  const ICONS: Record<SectorKey, string> = {
    privacy: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'sec-it': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    health: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    fintech: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/>',
    education: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    'ai-governance': '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    accessibility: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6M12 13l-4 7M12 13l4 7M5 10h14"/>',
  };
  const SECTOR_COLOR: Record<SectorKey, string> = {
    privacy: 'blue',
    'sec-it': 'rose',
    health: 'emerald',
    fintech: 'amber',
    education: 'violet',
    'ai-governance': 'sky',
    accessibility: 'cyan',
  };

  interface Group {
    sector: SectorKey;
    slug: string;
    live: boolean;
    keys: ComplianceKey[];
  }

  // Ratified inventory order (Part K7/O) — sectors are the L2 pages; only
  // privacy exists today, the rest render inert until canonized.
  const groups: Group[] = [
    { sector: 'privacy', slug: 'privacy', live: true, keys: ['gdpr', 'ccpa-cpra', 'iso-27701', 'iso-27018', 'iso-27555', 'eu-data-act'] },
    { sector: 'sec-it', slug: 'sec-it', live: false, keys: ['iso-27001', 'iso-27002', 'iso-27017', 'soc-2', 'nist-csf', 'cisa-ztmm', 'nis2', 'owasp', 'cra'] },
    { sector: 'health', slug: 'health', live: false, keys: ['hipaa'] },
    { sector: 'fintech', slug: 'fintech', live: false, keys: ['glba', 'pci-dss', 'dora'] },
    { sector: 'education', slug: 'education', live: false, keys: ['ferpa'] },
    { sector: 'ai-governance', slug: 'ai-governance', live: false, keys: ['ai-act', 'iso-42001', 'iso-23894', 'iso-42005', 'nist-ai-rmf'] },
    { sector: 'accessibility', slug: 'accessibility', live: false, keys: ['wcag', 'vpat', 'section-508', 'en-301-549'] },
  ];

  const colorFor = (sector: SectorKey) => SECTOR_COLOR[sector];
  const iconFor = (sector: SectorKey) => ICONS[sector];

  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    blue: { bg: 'rgba(59,130,246,0.2)', text: '#60a5fa', border: 'rgba(59,130,246,0.3)' },
    sky: { bg: 'rgba(14,165,233,0.2)', text: '#38bdf8', border: 'rgba(14,165,233,0.3)' },
    cyan: { bg: 'rgba(6,182,212,0.2)', text: '#22d3ee', border: 'rgba(6,182,212,0.3)' },
    violet: { bg: 'rgba(139,92,246,0.2)', text: '#a78bfa', border: 'rgba(139,92,246,0.3)' },
    emerald: { bg: 'rgba(16,185,129,0.2)', text: '#34d399', border: 'rgba(16,185,129,0.3)' },
    amber: { bg: 'rgba(245,158,11,0.2)', text: '#fbbf24', border: 'rgba(245,158,11,0.3)' },
    rose: { bg: 'rgba(244,63,94,0.2)', text: '#fb7185', border: 'rgba(244,63,94,0.3)' },
  };
</script>

<svelte:window onclick={close} />

<div class="cmp-menu" role="presentation" onclick={(e) => e.stopPropagation()} onkeydown={(e) => e.stopPropagation()}>
  <button
    onclick={toggle}
    class="cmp-trigger"
    class:cmp-active={activeCompliance !== null}
    aria-expanded={open}
    aria-label={cc.menu.trigger}
  >
    {cc.menu.trigger}
    <svg class="cmp-chevron" class:cmp-chevron-open={open} viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M3 4.5L6 7.5L9 4.5" />
    </svg>
  </button>

  <!-- Panel stays in the DOM (SSR-rendered) so crawlers see the nav links;
       `hidden` only gates visibility — never removes them. -->
  <div class="cmp-panel" hidden={!open}>
    <a href={complianceHref} class="cmp-all-link">
      <svg class="cmp-home-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
      {cc.menu.allCompliances}
    </a>
    <div class="cmp-groups">
      {#each groups as g}
        <div class="cmp-group">
          {#if g.live}
            <a href="{complianceHref}{g.slug}/" class="cmp-group-head cmp-group-link">
              {cc.sectors[g.sector].name}
              <svg class="cmp-group-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          {:else}
            <div class="cmp-group-head cmp-group-inert">{cc.sectors[g.sector].name}</div>
          {/if}
          <div class="cmp-grid">
            {#each g.keys as key}
              {@const tile = cc.tiles[key]}
              {@const c = colorMap[colorFor(g.sector)]}
              {#if g.live}
                <a href="{complianceHref}{g.slug}/#{key}" class="cmp-card">
                  <div class="cmp-card-icon" style={`background:${c.bg};color:${c.text}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      {@html iconFor(g.sector)}
                    </svg>
                  </div>
                  <div class="cmp-card-body">
                    <div class="cmp-card-title">{tile.name}</div>
                    <div class="cmp-card-desc">{tile.tagline}</div>
                  </div>
                </a>
              {:else}
                <div class="cmp-card cmp-card-inert">
                  <div class="cmp-card-icon" style={`background:${c.bg};color:${c.text}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      {@html iconFor(g.sector)}
                    </svg>
                  </div>
                  <div class="cmp-card-body">
                    <div class="cmp-card-title">{tile.name}</div>
                    <div class="cmp-card-desc">{tile.tagline}</div>
                  </div>
                </div>
              {/if}
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .cmp-menu {
    position: relative;
    display: inline-block;
  }

  .cmp-trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.875rem;
    color: #cbd5e1;
    background: none;
    border: 1px solid transparent;
    cursor: pointer;
    padding: 0.25rem 0.625rem;
    margin: -0.25rem -0.625rem;
    border-radius: 0.375rem;
    transition: border-color 0.2s, background-color 0.2s;
    white-space: nowrap;
  }

  .cmp-trigger:hover {
    border-color: rgb(96 165 250 / 0.4);
    background-color: rgb(96 165 250 / 0.1);
  }

  .cmp-active {
    color: #60a5fa;
  }

  .cmp-chevron {
    width: 0.75rem;
    height: 0.75rem;
    transition: transform 0.2s;
  }

  .cmp-chevron-open {
    transform: rotate(180deg);
  }

  .cmp-panel {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 100%;
    margin-top: 0.5rem;
    width: min(960px, 94vw);
    max-height: 80vh;
    overflow-y: auto;
    border-radius: 1rem;
    border: 1px solid rgba(51, 65, 85, 0.6);
    background: rgba(15, 23, 42, 0.96);
    padding: 1.25rem;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(16px);
    z-index: 100;
  }

  .cmp-all-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    font-size: 0.75rem;
    font-weight: 500;
    color: #94a3b8;
    text-decoration: none;
    transition: color 0.2s;
  }

  .cmp-all-link:hover {
    color: #60a5fa;
  }

  .cmp-home-icon {
    width: 1rem;
    height: 1rem;
  }

  .cmp-groups {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .cmp-group-head {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    margin-bottom: 0.5rem;
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #64748b;
    text-decoration: none;
  }

  .cmp-group-link {
    color: #94a3b8;
    transition: color 0.2s;
  }

  .cmp-group-link:hover {
    color: #60a5fa;
  }

  .cmp-group-arrow {
    width: 0.75rem;
    height: 0.75rem;
  }

  .cmp-group-inert {
    opacity: 0.7;
  }

  .cmp-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.625rem;
  }

  .cmp-card {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    padding: 0.5rem;
    border-radius: 0.625rem;
    border: 1px solid transparent;
    text-decoration: none;
    transition: border-color 0.2s, background-color 0.2s;
  }

  a.cmp-card:hover {
    border-color: rgba(100, 116, 139, 0.4);
    background: rgba(30, 41, 59, 0.5);
  }

  .cmp-card-inert {
    opacity: 0.55;
  }

  .cmp-card-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.75rem;
    height: 1.75rem;
    border-radius: 0.5rem;
    flex-shrink: 0;
  }

  .cmp-card-icon svg {
    width: 0.875rem;
    height: 0.875rem;
  }

  .cmp-card-body {
    min-width: 0;
  }

  .cmp-card-title {
    font-size: 0.75rem;
    font-weight: 600;
    color: #f1f5f9;
    line-height: 1.25;
  }

  .cmp-card-desc {
    font-size: 0.6875rem;
    color: #94a3b8;
    line-height: 1.35;
    margin-top: 0.125rem;
  }

  @media (max-width: 900px) {
    .cmp-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
