# Devin Rule: NEVER use bg-clip-text gradient on text below hero sizes

## Trigger
- Applies whenever writing or editing text styling in this repository.

## The defect (empirically verified 2026-12-14, dev-c title saga)
`background-clip: text` + transparent color forces the browser into
grayscale-only antialiasing: subpixel AA (ClearType) is impossible on a
transparent-ink mask. At section-title sizes (24-30px) the glyphs lose
curve smoothing — users perceive "a different font, no rounded strokes".
Additionally colored gradient ink NEVER reaches white luminance, so
gradient text reads non-bold even at font-weight 700.

## Enforcement
- AI agent MUST NOT use `bg-clip-text`/`text-transparent` gradient text
  below hero sizes (>= 48px may be evaluated case by case).
- Brand accents on titles use SOLID colors — the forDevs vocabulary
  anchor is `sky-400` (#38bdf8), the hero tagline color.
- The persistent spec `use-cases-developer-variants.e2e.ts` pins the
  rendered color — enforcement over verification.

## Scope exception — home narrative sections (ratified 2026-12-15)

The home page (`src/pages/[lang]/index.astro`) is an explicit, user-ratified
exception: its narrative section titles deliberately use gradient ink as part
of the home's visual identity, and the persistent spec
`specs/home-production.spec.ts` pins `bg-clip-text` + `text-transparent` on
every narrative `h2`. The antialiasing trade-off is consciously accepted on
the home by user decision (see `primebrick-workspace/ai-plans/
feature-website-product-story.md` — RESUME DECISIONS and GRADIENT CONFLICT
CLOSEOUT 2026-12-15).

The prohibition remains fully in force everywhere else: use-cases pages,
demo pages, and any other section-title context below hero size.
