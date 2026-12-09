// Language-switch path builder — user directive 2026-12-09: switching language
// must keep the visitor on the same page, never redirect home.
const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

export function buildLangPath(currentPath: string, targetCode: string): string {
  // Split off query/hash so the prefix logic only sees the path portion.
  const suffixMatch = currentPath.match(/^([^?#]*)([?#][\s\S]*)?$/);
  const path = suffixMatch?.[1] ?? currentPath;
  const suffix = suffixMatch?.[2] ?? '';
  // Strip the locale prefix only when it is a complete first segment.
  const stripped = path.replace(new RegExp(`^/(?:${LANGS.join('|')})(?=/|$)`), '');
  const rest = stripped === '' ? '/' : stripped;
  return `/${targetCode}${rest}${suffix}`;
}
