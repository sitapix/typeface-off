import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';

/**
 * Resolve a catalog URL for use in markup. Self-hosted entries are
 * root-relative (`/fonts/x.woff2`) and need the deploy's base path; absolute
 * URLs (Bunny / Fontsource) pass through.
 *
 * Call this at render time, not module load: during prerendering `asset()`
 * returns a path relative to the page being rendered.
 */
export function staticUrl(url: string): string {
  return url.startsWith('/') ? asset(url.slice(1) as AssetPath) : url;
}
