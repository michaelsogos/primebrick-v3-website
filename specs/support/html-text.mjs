// Shared visible-text extraction for end-user rendering specs.
// Extracts visible text fragments in document order: strips script/style
// blocks, replaces tags with fragment boundaries, decodes common entities,
// normalizes whitespace. Deterministic for the same rendered HTML.
export function extractVisibleText(html) {
  let s = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<style\b[\s\S]*?<\/style>/gi, '');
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
