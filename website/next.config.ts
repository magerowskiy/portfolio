import type { NextConfig } from "next";

const production = process.env.NODE_ENV === "production";
const isGitHubPages = process.env.GITHUB_PAGES === "true";

// Static Next.js bootstrap scripts and Motion styles currently require inline code.
// Nonce-based CSP would require dynamic rendering; keep the remaining sources local.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${production ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${production ? "" : " ws: wss:"}`,
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
  "form-action 'none'",
  ...(production ? ["upgrade-insecure-requests"] : []),
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: !isGitHubPages,
  partialPrefetching: !isGitHubPages,
  ...(isGitHubPages
    ? {
        output: "export" as const,
        basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "/portfolio",
      }
    : {
        headers() {
          const security = [
            { key: "Content-Security-Policy", value: csp },
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "X-Frame-Options", value: "DENY" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), browsing-topics=()" },
            ...(production ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
          ];
          const assetCache = [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }];
          return [
            { source: "/:path*", headers: security },
            ...(production ? [
              { source: "/people/:path*", headers: assetCache },
              { source: "/folder-art/:path*", headers: assetCache },
            ] : []),
          ];
        },
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
