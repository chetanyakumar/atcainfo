import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Cache under node_modules (usually excluded from OneDrive selective sync)
  distDir: "node_modules/.cache/next",
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
