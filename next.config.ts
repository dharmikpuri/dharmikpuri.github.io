import type { NextConfig } from "next";

// Static export so the site keeps deploying to GitHub Pages (gh-pages branch).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // A stray lockfile in the parent folder would otherwise be picked as the workspace root.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
