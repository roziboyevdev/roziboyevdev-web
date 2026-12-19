import type { NextConfig } from "next";

/**
 * Fully static site: `next build` writes plain HTML/CSS/JS to `out/`, which
 * Cloudflare (Workers static assets or Pages) serves without a Node.js server.
 * Cache Components / Partial Prefetching are not supported with `output: "export"`.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
