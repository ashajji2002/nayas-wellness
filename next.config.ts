import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for simple Vercel hosting of a single-page site.
  // Remove this if you later add API routes or server-side features.
  output: "export",
  distDir: "dist",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
