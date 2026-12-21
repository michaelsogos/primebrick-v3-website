// Shared visible-text extraction for end-user rendering specs.
// Extracts visible text fragments in document order: strips script/style
// blocks, replaces tags with fragment boundaries, decodes common entities,
// normalizes whitespace. Deterministic for the same rendered HTML.
//
// Volatile-by-design content is masked to a stable token — the demo exports
// page prints "Generated <today>" (a deliberately fresh, dynamic document
// date); the inventory is a copy-audit surface, not a clock, so the volatile
// date is normalized on BOTH sides (committed regeneration and live
// comparison share this extractor — they can never drift apart).
export function extractVisibleText(html) {
  html = html.replace(/Generated \d{4}-\d{2}-\d{2}/g, 'Generated {date}');
  // the footer renders the package version — volatile-per-release by design,
  // same class as the date: the baselines pin the fragment's presence,
  // never the exact release number (masking keeps releases baseline-stable)
  html = html.replace(/v\d+\.\d+\.\d+/g, 'v{version}');
  let s = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<style\b[\s\S]*?<\/style>/gi, '');
  s = s.replace(/<template\b[\s\S]*?<\/template>/gi, '');
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<[^>]+>/g, '\n');
  s = s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&#x2F;/g, '/').replace(/&nbsp;/g, ' ');
  return s
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line) => line.length > 0);
}
