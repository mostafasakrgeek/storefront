/**
 * Builds `/login` with an optional `from` query for returning after sign-in.
 * Uses pathname + search so filters and tab state can be restored when safe.
 */
export function getLoginUrlWithReturn(): string {
  if (typeof window === 'undefined') return '/login';

  const path = window.location.pathname + window.location.search;
  if (path.startsWith('/login')) return '/login';

  return `/login?from=${encodeURIComponent(path)}`;
}
