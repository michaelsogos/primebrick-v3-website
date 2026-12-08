// Persona semantic ordering — end-user contract (user directive 2026-12-08,
// FASE TIC): personas everywhere follow the real target priority —
// descending decision power: Visionary Entrepreneur (vision), CTO (budget),
// Solution Architect (evaluation), Tech Leader (champion), Developer
// (implementation), SOC Team (operations). Surfaces: nav mega menu, footer
// sitemap, use-cases hub cards, the next-persona tour chain.

import { describe, it, expect } from 'vitest';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

const EXPECTED = [
  'visionary-entrepreneur',
  'cto',
  'solution-architect',
  'tech-leader',
  'developer',
  'soc-team',
];

async function getHtml(path: string): Promise<string> {
  const res = await fetch(`${BASE}${path}`);
  expect(res.status).toBe(200);
  return res.text();
}

// Order of persona slugs as they appear in a blob of HTML — href-based.
function personaOrderIn(blob: string): string[] {
  const order: string[] = [];
  for (const m of blob.matchAll(/href="\/en\/use-cases\/([a-z-]+)\//gi)) {
    const slug = m[1];
    if (!order.includes(slug)) order.push(slug);
  }
  return order;
}

describe('persona semantic order — target priority everywhere', () => {
  it('the use-cases hub lists cards in target-priority order', async () => {
    const html = await getHtml('/en/use-cases/');
    const order = personaOrderIn(html).filter((s) => EXPECTED.includes(s));
    expect(order).toEqual(EXPECTED);
  });

  it('the nav mega menu renders personas in target-priority order', async () => {
    const html = await getHtml('/en/');
    const navMatch = html.match(/<nav[\s\S]*?<\/nav>/i);
    expect(navMatch).toBeTruthy();
    const order = personaOrderIn(navMatch![0]).filter((s) => EXPECTED.includes(s));
    expect(order).toEqual(EXPECTED);
  });

  it('the footer sitemap renders personas in target-priority order', async () => {
    const html = await getHtml('/en/');
    const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/i);
    expect(footerMatch).toBeTruthy();
    const order = personaOrderIn(footerMatch![0]).filter((s) => EXPECTED.includes(s));
    expect(order).toEqual(EXPECTED);
  });

  it('the persona tour chain follows the same order (visionary → cto → solution-architect)', async () => {
    const ve = await getHtml('/en/use-cases/visionary-entrepreneur/');
    expect(ve).toMatch(/href="\/en\/use-cases\/cto\/"/);
    const cto = await getHtml('/en/use-cases/cto/');
    expect(cto).toMatch(/href="\/en\/use-cases\/solution-architect\/"/);
    const soc = await getHtml('/en/use-cases/soc-team/');
    expect(soc).toMatch(/href="\/en\/use-cases\/visionary-entrepreneur\/"/);
  });

  it('the use-cases hub meta description and intro lead with the vision/budget personas', async () => {
    const html = await getHtml('/en/use-cases/');
    const meta = html.match(/name="description"[^>]*content="([^"]*)"/i) ?? html.match(/content="([^"]*)"[^>]*name="description"/i);
    expect(meta).toBeTruthy();
    const text = meta![1];
    const veIdx = text.indexOf('Visionary Entrepreneur');
    const devIdx = text.indexOf('Developer');
    expect(veIdx).toBeGreaterThanOrEqual(0);
    expect(devIdx).toBeGreaterThan(veIdx);
    expect(html.indexOf('chasing the vision')).toBeLessThan(html.indexOf('writing the code'));
  });
});
