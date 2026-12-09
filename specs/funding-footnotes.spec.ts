// End-user contract, R1 preview (user directive 2026-12-09):
// funding-math numbers carry footnotes linking authoritative sources;
// competitor vendors are never NAMED in visible text — the citation is
// anonymized ("leading vendors' public pricing pages, accessed yyyy-mm")
// while the link carries the source. Non-competitors (OpenAI, Glassdoor,
// Hetzner) may be named. OpenAI cost is framed as a usage assumption.
import { describe, it, expect, beforeAll } from 'vitest';

// Asserted against the LIVE rendered page (end-user contract), not the
// .astro source — the copy was extracted into i18n modules in R3-T2, so
// source-grepping would test file layout, not what the user sees.
// Requires the dev server on http://localhost:4321 (override with BASE_URL).
const envBase = process.env.BASE_URL ?? '';
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

let page = '';
let faqBlock = '';

beforeAll(async () => {
  const res = await fetch(`${BASE}/en/use-cases/visionary-entrepreneur/`);
  if (!res.ok) throw new Error(`fetch failed: ${res.status}`);
  page = await res.text();
  const faqIdx = page.indexOf('Sources &amp; methodology');
  const faqEnd = faqIdx === -1 ? -1 : page.indexOf('</section>', faqIdx);
  faqBlock = faqIdx === -1 ? '' : page.slice(faqIdx, faqEnd);
}, 20000);

describe('funding math footnotes — R1 preview contract', () => {
  it('links authoritative sources for the citable numbers', () => {
    // competitor-sensitive data cites neutral aggregators only (contract
    // refined 2026-12-09: never link competitor sites — not even in hrefs);
    // non-competitors are linked directly.
    expect(page).toMatch(/https?:\/\/(www\.)?artificialanalysis\.ai\//);
    expect(page).toMatch(/https?:\/\/(www\.)?glassdoor\.com\//);
    expect(page).toMatch(/https?:\/\/aws\.amazon\.com\/rds\/postgresql\/pricing/);
    expect(page).toMatch(/https?:\/\/(www\.)?digitalocean\.com\/pricing\/managed-databases/);
  });

  it('never names competitor vendors in visible text — neutral citations instead', () => {
    // strip tags and link hrefs, then scan what the reader actually sees
    const visible = page
      .replace(/href="[^"]*"/g, '')
      .replace(/<[^>]+>/g, ' ')
      .toLowerCase();
    expect(visible).not.toMatch(/\bretool\b/);
    expect(visible).not.toMatch(/\bauth0\b/);
    expect(visible).not.toMatch(/\boutsystems\b/);
    // the neutral-comparison framing must be present instead
    expect(visible).toMatch(/neutral platform comparisons|independent ciam directory/);
    expect(visible).toMatch(/accessed|as of/);
  });

  it('OpenAI figure is framed as a usage assumption, not a fact', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/assumption|typical workload|estimate/);
  });

  it('time-to-market figures are marked as estimates', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/time to market[\s\S]{0,200}(estimate|our estimate)/);
  });
});

describe('R1 refinement — neutral sources + infra redesign (user directives)', () => {
  it('ZERO competitor domains anywhere in source — hrefs included', () => {
    const raw = page.toLowerCase();
    expect(raw).not.toMatch(/retool\.com/);
    expect(raw).not.toMatch(/auth0\.com/);
    expect(raw).not.toMatch(/outsystems\.com/);
  });

  it('neutral super-partes aggregators are the citation targets', () => {
    expect(page).toMatch(/https?:\/\/(www\.)?dbvis\.com\//);
    expect(page).toMatch(/https?:\/\/(www\.)?guptadeepak\.com\//);
  });

  it('infra label carries the decisive-components hint', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/infrastructure forecast[\s\S]{0,400}postgresql/);
    expect(lower).toMatch(/infrastructure forecast[\s\S]{0,400}redis/);
  });

  it('"(on top)" is gone — fixed-cost semantics instead', () => {
    expect(page).not.toMatch(/\(on top\)/);
    expect(page.toLowerCase()).toMatch(/fixed cost/);
  });

  it('the hidden per-seat infrastructure rebase is explained', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/rebase|embedded|embeds|hidden/);
    expect(lower).toMatch(/per-seat|per seat/);
  });
});

describe('hint layout — parentheticals render UNDER the value, never right (user directive)', () => {
  it.each(['(fixed cost — either way)', '(the only fixed cost)', '(our estimate)'])(
    'hint "%s" is on its own line below the value',
    (hint) => {
      const idx = page.indexOf(hint);
      expect(idx).toBeGreaterThan(-1);
      // the hint must be preceded by a line break within a few characters —
      // inline-right placement (a bare space) is the rejected layout
      const before = page.slice(Math.max(0, idx - 120), idx);
      expect(before).toMatch(/<br\s*\/?>\s*(<span[^>]*>\s*)?$/);
    },
  );
});

describe('AI API row — provider-neutral framing (user directive)', () => {
  it('the row label is provider-neutral, not OpenAI-specific', () => {
    expect(page).toMatch(/<span>AI API — any OpenAI-compatible provider/i);
    expect(page).not.toMatch(/<span>OpenAI API \(AI features\)/);
  });
  it('framing targets end-user processes/features, not development', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/end-user|end user|processes/);
  });
});

describe('infra composition honesty — the machine IS the floor (user correction)', () => {
  it('footnote states the machine cost floor explicitly — nothing runs for free', () => {
    const lower = page.toLowerCase();
    // the composition must name the machine/host as the cost floor,
    // not present self-hosted components as near-zero marginal
    expect(lower).toMatch(/machine|host|vps|instance/);
    expect(lower).toMatch(/\$30[–-]?\$?60|\$30|740|hours?/);
    expect(lower).not.toMatch(/starts around \$10[–-]50/);
  });
});

describe('infra costs are SEPARATE and both necessary (user correction 2)', () => {
  it('card range spans bottom-scraping to well-structured startup — $100–$500', () => {
    expect(page).toMatch(/\$100–\$500\/mo/);
    expect(page).not.toMatch(/\$30–\$400\/mo/);
    expect(page).not.toMatch(/\$100–\$400\/mo/);
  });
  it('range framing speaks to the entrepreneur — startup scale, not enterprise HA', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/startup|bottom|leanest/);
    expect(lower).not.toMatch(/enterprise-grade/);
  });
  it('footnote composes the separated costs explicitly', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/separate/);
    expect(lower).toMatch(/postgresql[^.]{0,120}\$50|\$50[^.]{0,120}postgresql/);
    expect(lower).toMatch(/machine[^.]{0,120}\$30|\$30[–-]60/);
  });
});

describe('footnotes-as-FAQ — sources become answers to skeptical questions (user directive)', () => {
  it('the source block is a details/summary accordion with ≥4 items', () => {
    const details = page.match(/<details[\s>]/g) || [];
    expect(details.length).toBeGreaterThanOrEqual(4);
    const summaries = page.match(/<summary[\s>]/g) || [];
    expect(summaries.length).toBeGreaterThanOrEqual(4);
  });
  it('each entry is a real question the skeptic would ask', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/where do .{0,60}(cost|figures?|numbers?|pricing).{0,20}\?/);
    expect(lower).toMatch(/(what|how much|where).{0,80}infrastructure.{0,40}\?/);
  });
  it('numbered superscript refs are gone from rows — no orphans', () => {
    expect(page).not.toMatch(/<sup class="ml-0\.5 text-\[10px\] text-slate-500">\d<\/sup>/);
  });
  it('the neutral source links survive inside the answers', () => {
    expect(page).toMatch(/dbvis\.com/);
    expect(page).toMatch(/guptadeepak\.com/);
    expect(page).toMatch(/artificialanalysis\.ai/);
    expect(page).toMatch(/glassdoor\.com/);
    expect(page).toMatch(/aws\.amazon\.com/);
  });
});

describe('year-1 totals are mathematically consistent with the rows (recalculation contract)', () => {
  // parse the monthly figures out of the red card rows and recompute —
  // the displayed totals must match the recomputation within rounding.
  const money = (re: RegExp): [number, number] | null => {
    const m = page.match(re);
    if (!m) return null;
    return [Number(m[1].replace(/,/g, '')), Number((m[2] ?? m[1]).replace(/,/g, ''))];
  };
  it('red card: year-1 total equals (seats+auth+ai+infra)×12 + salary', () => {
    const seats = money(/Admin panel SaaS[\s\S]{0,200}\$(\d+)–\$(\d+,?\d*)\/mo/);
    const auth = money(/Auth provider[\s\S]{0,200}\$(\d+,?\d*)\/mo/);
    const ai = money(/AI API[\s\S]{0,200}\$(\d+,?\d*)\/mo/);
    const infra = money(/Infrastructure forecast[\s\S]{0,400}\$(\d+)–\$(\d+)\/mo/);
    expect(seats && auth && ai && infra, 'could not parse red rows').toBeTruthy();
    const [sL, sH] = seats!, [aL] = auth!, [aiL] = ai!, [iL, iH] = infra!;
    const monthlyLow = sL + aL + aiL + iL;
    const monthlyHigh = sH + aL + aiL + iH;
    const salaryLow = 100_000, salaryHigh = 200_000;
    const totalLow = monthlyLow * 12 + salaryLow;
    const totalHigh = monthlyHigh * 12 + salaryHigh;
    const displayed = page.match(/Year-1 cost<\/span><span class="text-rose-400">~\$(\d+)k–\$(\d+)k<\/span>/);
    expect(displayed, 'no displayed red total').toBeTruthy();
    const [dispLow, dispHigh] = [Number(displayed![1]) * 1000, Number(displayed![2]) * 1000];
    // totals are rounded to the nearest $1k — tolerance ±1k
    expect(Math.abs(dispLow - totalLow), `low: displayed ${dispLow} vs recomputed ${totalLow}`).toBeLessThanOrEqual(1000);
    expect(Math.abs(dispHigh - totalHigh), `high: displayed ${dispHigh} vs recomputed ${totalHigh}`).toBeLessThanOrEqual(1000);
  });
  it('green card: year-1 total equals infra×12 exactly', () => {
    const infra = money(/Infrastructure forecast[\s\S]{0,400}\$(\d+)–\$(\d+)\/mo/);
    expect(infra).toBeTruthy();
    const [iL, iH] = infra!;
    const displayed = page.match(/Year-1 cost<\/span><span class="text-emerald-400">\$(\d+,?\d*)–\$(\d+,?\d*)\/yr<\/span>/);
    expect(displayed, 'no displayed green total').toBeTruthy();
    expect(Number(displayed![1].replace(/,/g, ''))).toBe(iL * 12);
    expect(Number(displayed![2].replace(/,/g, ''))).toBe(iH * 12);
  });
  it('the seats row range matches the neutral source cited in the FAQ ($50–$650)', () => {
    const seats = money(/Admin panel SaaS[\s\S]{0,200}\$(\d+)–\$(\d+,?\d*)\/mo/);
    expect(seats).toBeTruthy();
    expect(seats![0]).toBe(50);
    expect(seats![1]).toBe(650);
  });
});

describe('sources accordion matches the page FAQ anatomy exactly (user directive)', () => {
  it('containers: p-5, backdrop-blur, border /50', () => {
    const det = faqBlock.match(/<details class="([^"]+)"/g) || [];
    expect(det.length).toBeGreaterThanOrEqual(5);
    for (const d of det) {
      expect(d).toContain('p-5');
      expect(d).toContain('backdrop-blur-sm');
      expect(d).toContain('border-slate-800/50');
    }
  });
  it('summaries: font-semibold white with float-right chevron svg', () => {
    const sums = faqBlock.match(/<summary class="([^"]+)"/g) || [];
    for (const sm of sums) {
      expect(sm).toContain('font-semibold');
      expect(sm).toContain('text-white');
    }
    expect(faqBlock).toMatch(/float-right text-slate-500 group-open:rotate-180/);
    expect(faqBlock).not.toContain('▸');
  });
  it('answers: mt-3 text-sm text-slate-400 like the site FAQ', () => {
    expect(faqBlock).toMatch(/mt-3 text-sm text-slate-400/);
    expect(faqBlock).not.toMatch(/text-xs/);
    expect(faqBlock).not.toMatch(/pl-5 text-sm leading-relaxed/);
  });
});
