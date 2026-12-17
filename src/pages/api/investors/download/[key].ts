// SSR endpoint — streams confidential investor documents from R2.
// Gate chain: cookie grant (HMAC-verified) → manifest whitelist → R2 object.
// No grant = 403 flat. Key outside the catalog manifest = 404 — the whitelist
// is what makes arbitrary object reads impossible by construction.
// Objects never enter git nor public assets: they exist only inside R2.

export const prerender = false;

import { verifyAccessToken, resolveInvestorsHmacSecret } from '../../../../lib/investors/token';
import { INVESTOR_CATALOG, BUNDLE_KEY } from '../../../../lib/investors/catalog';

const ALLOWED_KEYS = new Set([...INVESTOR_CATALOG.map((d) => d.key), BUNDLE_KEY]);

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function GET({ params, request }: { params: { key?: string }; request: Request }): Promise<Response> {
  try {
    const key = params.key ?? '';

    // 1. Manifest whitelist first — cheap, secretless, and it rejects
    // traversal-shaped or unknown keys before anything else happens.
    if (!ALLOWED_KEYS.has(key)) return json({ error: 'not_found' }, 404);

    // 2. Cookie grant — the token IS the cookie, verified on every download.
    let hmacSecret: string | undefined;
    let bucket: any;
    try {
      const { env } = await import('cloudflare:workers');
      hmacSecret = resolveInvestorsHmacSecret(env.INVESTORS_HMAC_SECRET, import.meta.env.DEV);
      bucket = env.INVESTOR_DOCS;
    } catch {
      return json({ error: 'server_misconfigured' }, 500);
    }
    if (!hmacSecret || !bucket) {
      console.error('investors download: missing INVESTORS_HMAC_SECRET or INVESTOR_DOCS binding');
      return json({ error: 'server_misconfigured' }, 500);
    }

    const cookieHeader = request.headers.get('cookie') ?? '';
    const match = cookieHeader.match(/(?:^|;\s*)pb_inv=([^;]+)/);
    const token = match?.[1] ?? '';
    const result = await verifyAccessToken(token, hmacSecret);
    if (!result.valid) return json({ error: 'forbidden' }, 403);

    // 3. Stream the object
    const object = await bucket.get(key);
    if (!object) {
      console.error('investors download: manifest key missing in R2:', key);
      return json({ error: 'not_found' }, 404);
    }

    const isZip = key.endsWith('.zip');
    const headers = new Headers();
    headers.set('Content-Type', isZip ? 'application/zip' : 'application/pdf');
    headers.set('Content-Disposition', `attachment; filename="${key}"`);
    headers.set('Cache-Control', 'private, no-store');
    if (object.size) headers.set('Content-Length', String(object.size));

    return new Response(object.body, { status: 200, headers });
  } catch (err) {
    console.error('investors download unexpected error:', err);
    return json({ error: 'internal_error' }, 500);
  }
}

export function ALL(): Response {
  return json({ error: 'method_not_allowed' }, 405);
}
