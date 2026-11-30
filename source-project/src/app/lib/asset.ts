/**
 * Resolve a file in `public/` against the base URL the site is served from,
 * so images work at "/" locally, under "/<repo>/" on GitHub Pages and on a
 * custom domain.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL
  const clean = path.replace(/^\/+/, '')
  return base.endsWith('/') ? `${base}${clean}` : `${base}/${clean}`
}
