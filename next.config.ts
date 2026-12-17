import type { NextConfig } from "next";
import { REDIRECTS } from "./src/data/redirects";

/**
 * While the rest of the old site is not migrated, any path without a Next.js page can be served
 * from the WordPress origin. Set LEGACY_ORIGIN (for example https://admin.aginpro.org) to enable it.
 */
const legacyOrigin = process.env.LEGACY_ORIGIN?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Old WordPress URLs end with a slash. We handle the slash ourselves so that an old URL reaches its
  // new route in ONE permanent redirect instead of two.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      ...REDIRECTS.flatMap((r) => [
        { source: `${r.source}/`, destination: r.destination, permanent: true },
        { source: r.source, destination: r.destination, permanent: true },
      ]),
      { source: "/:path+/", destination: "/:path+", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: legacyOrigin ? [{ source: "/:path*", destination: `${legacyOrigin}/:path*` }] : [],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
