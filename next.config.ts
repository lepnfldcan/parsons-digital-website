import type { NextConfig } from "next";

const SITE = "https://parsonsdigital.com";

// Vercel sets VERCEL_ENV at build time: "production", "preview" or "development".
const vercelEnv = process.env.VERCEL_ENV;

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // One official address: https://parsonsdigital.com.
  // Permanent (308) redirects keep the path, and Next.js passes the query string through.
  async redirects() {
    // Host values are patterns; Vercel only routes this project's own domains here.
    const toApex = (host: string) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `${SITE}/:path*`,
      permanent: true,
    });
    return [
      toApex("www.parsonsdigital.com"),
      // Production also answers on *.vercel.app addresses. Send those to the real domain too,
      // but only for production builds, so preview deployments keep working on their own URLs.
      ...(vercelEnv === "production" ? [toApex(".*\\.vercel\\.app")] : []),
    ];
  },
  // Sales previews for prospects live in public/previews/<name>/index.html.
  // This lets /previews/<name> open them without the /index.html part.
  async rewrites() {
    return [
      {
        source: "/previews/:slug",
        destination: "/previews/:slug/index.html",
      },
    ];
  },
  async headers() {
    return [
      // Prospect previews are private samples: keep them out of search results.
      // They are also left out of the sitemap and every menu.
      {
        source: "/previews/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/(.*)",
        headers: [
          ...securityHeaders,
          // Keep preview deployments out of search results.
          ...(vercelEnv === "preview" ? [{ key: "X-Robots-Tag", value: "noindex" }] : []),
        ],
      },
    ];
  },
};

export default nextConfig;
