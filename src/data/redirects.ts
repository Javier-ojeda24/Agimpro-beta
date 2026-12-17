/**
 * Old aginpro.org (WordPress) URLs that now live under a different route.
 * Next.js sends 308 for `permanent: true`, which Google treats like a 301.
 *
 * Paths that keep the same name (/hazte-socio, /contacto) need no entry: Next.js already
 * redirects the old trailing-slash form (/hazte-socio/) to /hazte-socio.
 *
 * Pages that are NOT migrated yet are not listed here: they are served from the
 * WordPress origin through the fallback rewrite in next.config.ts (see LEGACY_ORIGIN in the README).
 */
export const REDIRECTS: { source: string; destination: string }[] = [
  { source: "/licencias/adquiere-tu-licencia", destination: "/licencias" },
  { source: "/isrc-agency-guatemala", destination: "/isrc" },
];
