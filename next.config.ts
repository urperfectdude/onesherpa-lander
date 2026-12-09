import type { NextConfig } from "next";

// Served from GitHub Pages at the custom domain https://simplrun.ai/
// (root, no base path). Keep in sync with src/lib/base-path.ts.
// NEXT_PUBLIC_BASE_PATH overrides this for preview builds (e.g. the dev
// branch, served at /dev/).
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // static HTML export for GitHub Pages
  basePath,
  trailingSlash: true, // emit folder/index.html so Pages serves clean URLs
  images: {
    unoptimized: true, // no image optimization server on Pages
  },
};

export default nextConfig;
