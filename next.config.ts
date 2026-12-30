/**
 * NEXT.JS CONFIGURATION FILE
 * ==========================
 */

import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";
import withBundleAnalyzerInit from "@next/bundle-analyzer";

const apiURL = process.env.NEXT_PUBLIC_API_URL ?? "";

const withPWA = withPWAInit({
  register: true,
  dest: "public",
  reloadOnOnline: true,
  cacheOnFrontEndNav: true,
  disable: process.env.NODE_ENV === "development",
  extendDefaultRuntimeCaching: true,
  workboxOptions: {
    // API responses can be private (messages, sessions), so the service worker
    // must not keep copies that outlive a sign-out.
    runtimeCaching: apiURL
      ? [
          {
            urlPattern: new RegExp(
              `^${apiURL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`,
            ),
            handler: "NetworkOnly" as const,
          },
        ]
      : [],
  },
});

const withBundleAnalyzer = withBundleAnalyzerInit({
  enabled: process.env.ANALYZE === "true",
  openAnalyzer: false,
});

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default withBundleAnalyzer(withPWA(nextConfig));
