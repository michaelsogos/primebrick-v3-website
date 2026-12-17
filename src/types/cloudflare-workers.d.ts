// Ambient types for the Workers runtime module 'cloudflare:workers'.
// The module exists inside the workerd runtime (Astro v6+/Cloudflare adapter
// server endpoints read bindings/secrets through it). The full
// @cloudflare/workers-types package is deliberately NOT pulled in globally —
// it clobbers DOM lib types in this hybrid codebase (content pages are DOM,
// endpoints are workers). This shim types exactly the surface this site uses.
declare module 'cloudflare:workers' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const env: Record<string, any>;
}
