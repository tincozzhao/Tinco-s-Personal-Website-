/**
 * Prefixes root-relative public paths with the GitHub Pages base path
 * (set in next.config.ts) so images resolve both locally and when deployed.
 */
export function asset(path: string) {
  if (!path.startsWith("/")) return path;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

/** Returns the small (640px) variant of an optimized photo, if it has one. */
export function thumb(path: string) {
  return path.endsWith(".webp") ? path.replace(/\.webp$/, "-sm.webp") : path;
}
