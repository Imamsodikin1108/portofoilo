import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tanpa ini, membuka dev server lewat 127.0.0.1 / IP LAN memblokir script
  // Next sehingga halaman tidak ter-hydrate dan semua tombol mati.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*"],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
