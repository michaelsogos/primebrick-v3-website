<script lang="ts">
  /**
   * ComplianceMegaMenu — the EXACT mirror of the use-cases megamenu (user-ratified
   * doctrine, plan Part P verbatim 2026-12-18): SMALL, compact, flat. First entry
   * "Tutte le compliances" with home icon → overview; then exactly 7 tiles — ONE
   * PER SECTOR PAGE — and nothing else. Acronym tiles NEVER appear here: GDPR,
   * PCI DSS, HIPAA are inner-page sections, not pages. No group headers — the
   * tiles ARE the sectors. Navigation is complete: every tile is live, always.
   */
  import { type LangCode } from '../../i18n/translations';
  import { getComplianceCopy, type SectorKey } from '../../i18n/compliance';
  import { SECTOR_ORDER, SECTOR_SLUG, SECTOR_ACCENT, SECTOR_ICON } from '../../i18n/compliance/sectors';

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

  const sectors = SECTOR_ORDER;

  function sectorHref(sector: SectorKey): string {
    return `${complianceHref}${SECTOR_SLUG[sector]}/`;
  }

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
    <div class="cmp-grid">
      {#each sectors as sector}
        {@const c = colorMap[SECTOR_ACCENT[sector]]}
        <a
          href={sectorHref(sector)}
          class="cmp-card"
          class:cmp-current={activeCompliance === SECTOR_SLUG[sector]}
          style={activeCompliance === SECTOR_SLUG[sector] ? `border-color:${c.border};background:${c.bg.replace('0.2','0.05')};` : ''}
        >
          <div class="cmp-card-icon" style={`background:${c.bg};color:${c.text}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              {@html SECTOR_ICON[sector]}
            </svg>
          </div>
          <div class="cmp-card-body">
            <div class="cmp-card-title">{cc.sectors[sector].name}</div>
            <div class="cmp-card-desc">{cc.menu.sectorTaglines[sector]}</div>
          </div>
        </a>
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
    width: 560px;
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

  .cmp-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }

  .cmp-card {
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    border-radius: 0.75rem;
    border: 1px solid rgba(30, 41, 59, 0.5);
    background: rgba(30, 41, 59, 0.3);
    padding: 0.75rem;
    text-decoration: none;
    transition: all 0.2s;
  }

  .cmp-card:hover {
    border-color: rgba(96, 165, 250, 0.3);
    background: rgba(30, 41, 59, 0.5);
  }

  .cmp-current {
    border-width: 1px;
  }

  .cmp-card-icon {
    flex-shrink: 0;
    width: 2rem;
    height: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
  }

  .cmp-card-icon svg {
    width: 1rem;
    height: 1rem;
  }

  .cmp-card-body {
    flex: 1;
    min-width: 0;
  }

  .cmp-card-title {
    font-size: 0.8125rem;
    font-weight: 600;
    color: #ffffff;
    line-height: 1.3;
  }

  .cmp-card-desc {
    margin-top: 0.25rem;
    font-size: 0.6875rem;
    color: #94a3b8;
    line-height: 1.4;
  }

  @media (max-width: 768px) {
    .cmp-panel {
      width: calc(100vw - 3rem);
      left: 0;
      transform: none;
    }
    .cmp-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
