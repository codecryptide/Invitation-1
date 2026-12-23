/**
 * Resolves public/ assets reliably across:
 * - Local Vite dev server (/)
 * - GitHub Pages subpath (/Invitation-1/)
 * - Static relative deployments (./)
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  if (base.endsWith('/')) {
    return `${base}${clean}`;
  }
  return `${base}/${clean}`;
}
